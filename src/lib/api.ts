import axios, { AxiosError, type InternalAxiosRequestConfig } from 'axios';
import ENDPOINTS from '../config/endpoints';

export const apiClient = axios.create({
  baseURL: (import.meta.env.VITE_API_URL ?? 'http://localhost:8000').replace(/\/api\/v1\/?$/, ''),
  headers: { 'Content-Type': 'application/json' },
  withCredentials: true,
});

// Remove credentials left by the previous localStorage-based auth flow.
if (typeof window !== 'undefined') {
  window.localStorage.removeItem('learninfy_access_token');
  window.localStorage.removeItem('learninfy_refresh_token');
}

type RetryableRequest = InternalAxiosRequestConfig & { _retry?: boolean };
let refreshPromise: Promise<boolean> | null = null;

async function refreshSession() {
  try {
    await axios.post(`${apiClient.defaults.baseURL}${ENDPOINTS.AUTH.REFRESH}`, undefined, {
      withCredentials: true,
      headers: { 'Content-Type': 'application/json' },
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
