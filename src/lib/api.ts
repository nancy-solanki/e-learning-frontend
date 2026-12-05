import axios, { AxiosError, type InternalAxiosRequestConfig } from 'axios';
import ENDPOINTS from '../config/endpoints';

export const apiClient = axios.create({
  baseURL: (import.meta.env.VITE_API_URL ?? 'http://localhost:8000').replace(/\/api\/v1\/?$/, ''),
  headers: { 'Content-Type': 'application/json' },
  withCredentials: true,
});

// Remove credentials left by the previous localStorage-based auth flow.
if (typeof window !== 'undefined') {
  try {
    window.localStorage?.removeItem('learninfy_access_token');
    window.localStorage?.removeItem('learninfy_refresh_token');
  } catch {
    // Storage can be unavailable in restricted browser contexts and test environments.
  }
}

type RetryableRequest = InternalAxiosRequestConfig & { _retry?: boolean };
let refreshPromise: Promise<boolean> | null = null;
let csrfPromise: Promise<string> | null = null;
let cachedCsrfToken: string | null = null;

function readCsrfCookie() {
  if (typeof document === 'undefined') return null;
  const cookie = document.cookie.split('; ').find((part) => part.startsWith('csrftoken='));
  return cookie ? decodeURIComponent(cookie.slice('csrftoken='.length)) : null;
}

function writeCsrfCookie(token: string) {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  const apiUrl = new URL(apiClient.defaults.baseURL ?? window.location.origin);
  if (apiUrl.hostname !== window.location.hostname || readCsrfCookie()) return;

  const secure = window.location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `csrftoken=${encodeURIComponent(token)}; Path=/; SameSite=Lax${secure}`;
}

async function getCsrfToken(): Promise<string> {
  if (cachedCsrfToken) return cachedCsrfToken;
  const currentToken = readCsrfCookie();
  if (currentToken) {
    cachedCsrfToken = currentToken;
    return currentToken;
  }
  csrfPromise ??= axios
    .get(`${apiClient.defaults.baseURL}${ENDPOINTS.AUTH.CSRF}`, { withCredentials: true })
    .then(({ data }) => {
      const token = data?.csrfToken;
      if (typeof token !== 'string' || !token.trim()) {
        throw new Error('CSRF endpoint returned an invalid csrfToken.');
      }
      cachedCsrfToken = token;
      writeCsrfCookie(token);
      return token;
    })
    .finally(() => {
      csrfPromise = null;
    });
  return csrfPromise;
}

export function resetCsrfTokenCache() {
  cachedCsrfToken = null;
}

apiClient.interceptors.request.use(async (config) => {
  if (!['get', 'head', 'options'].includes((config.method ?? 'get').toLowerCase())) {
    const token = await getCsrfToken();
    config.headers['X-CSRFToken'] = token;
  }
  return config;
});

async function refreshSession() {
  try {
    const csrfToken = await getCsrfToken();
    await axios.post(`${apiClient.defaults.baseURL}${ENDPOINTS.AUTH.REFRESH}`, undefined, {
      withCredentials: true,
      headers: {
        'Content-Type': 'application/json',
        ...(csrfToken ? { 'X-CSRFToken': csrfToken } : {}),
      },
    });
    return true;
  } catch {
    return false;
  }
}

apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const request = error.config as RetryableRequest | undefined;
    if (
      error.response?.status !== 401 ||
      !request ||
      request._retry ||
      request.url?.includes(ENDPOINTS.AUTH.REFRESH) ||
      request.url?.includes(ENDPOINTS.AUTH.SIGN_IN) ||
      request.url?.includes(ENDPOINTS.AUTH.SIGN_UP)
    ) {
      return Promise.reject(error);
    }

    request._retry = true;
    refreshPromise ??= refreshSession().finally(() => {
      refreshPromise = null;
    });

    if (!(await refreshPromise)) return Promise.reject(error);
    return apiClient(request);
  }
);

export function getApiErrorMessage(error: unknown, fallback: string) {
  if (!(error instanceof AxiosError)) return fallback;
  const data = error.response?.data as
    | string
    | string[]
    | {
        detail?: string | string[];
        message?: string | string[];
        non_field_errors?: string[];
        [field: string]: string | string[] | undefined;
      }
    | undefined;
  if (typeof data === 'string') return data;
  if (Array.isArray(data)) return data[0] ?? fallback;
  if (!data) return fallback;
  const message = Object.values(data).find(
    (value): value is string | string[] =>
      typeof value === 'string' || (Array.isArray(value) && value.length > 0)
  );
  return Array.isArray(message) ? (message[0] ?? fallback) : (message ?? fallback);
}
