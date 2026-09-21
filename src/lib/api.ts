import axios, { AxiosError, type InternalAxiosRequestConfig } from 'axios';
import ENDPOINTS from '../config/endpoints';

export const ACCESS_TOKEN_KEY = 'learninfy_access_token';
export const REFRESH_TOKEN_KEY = 'learninfy_refresh_token';

export const apiClient = axios.create({
  baseURL: (import.meta.env.VITE_API_URL ?? 'http://localhost:8000').replace(/\/api\/v1\/?$/, ''),
  headers: { 'Content-Type': 'application/json' },
});

let refreshPromise: Promise<string | null> | null = null;

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem(ACCESS_TOKEN_KEY);
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

const refreshAccessToken = async () => {
  const refresh = localStorage.getItem(REFRESH_TOKEN_KEY);
  if (!refresh) return null;
  const response = await axios.post<{ access: string; refresh?: string }>(
    `${apiClient.defaults.baseURL}${ENDPOINTS.AUTH.REFRESH}`,
    { refresh }
  );
  localStorage.setItem(ACCESS_TOKEN_KEY, response.data.access);
  if (response.data.refresh) localStorage.setItem(REFRESH_TOKEN_KEY, response.data.refresh);
  return response.data.access;
};

apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const request = error.config as (InternalAxiosRequestConfig & { _retry?: boolean }) | undefined;
    if (
      error.response?.status !== 401 ||
      !request ||
      request._retry ||
      request.url?.includes(ENDPOINTS.AUTH.REFRESH)
    ) {
      return Promise.reject(error);
    }
    request._retry = true;
    refreshPromise ??= refreshAccessToken().finally(() => {
      refreshPromise = null;
    });
    const token = await refreshPromise;
    if (!token) {
      localStorage.removeItem(ACCESS_TOKEN_KEY);
      localStorage.removeItem(REFRESH_TOKEN_KEY);
      return Promise.reject(error);
    }
    request.headers.Authorization = `Bearer ${token}`;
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

export function storeTokens(tokens: { access: string; refresh: string }) {
  localStorage.setItem(ACCESS_TOKEN_KEY, tokens.access);
  localStorage.setItem(REFRESH_TOKEN_KEY, tokens.refresh);
}

export function clearTokens() {
  localStorage.removeItem(ACCESS_TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
}
