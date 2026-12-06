import { useEffect, useState } from 'react';
import ENDPOINTS from '../../../config/endpoints';
import { apiClient } from '../../../lib/api';

export type Category = {
  id: number | string;
  name: string;
  slug: string;
  description?: string;
  thumbnail?: string | { url?: string; image?: string; src?: string } | null;
  image?: string | { url?: string; image?: string; src?: string } | null;
};

type CategoryResponse =
  | Category[]
  | { results: Category[]; count?: number; next?: string | null; previous?: string | null };

type CategorySnapshot = {
  categories: Category[];
  loading: boolean;
  error: boolean;
  count: number;
  next: string | null;
  previous: string | null;
};

let snapshot: CategorySnapshot = {
  categories: [],
  loading: true,
  error: false,
  count: 0,
  next: null,
  previous: null,
};
let request: Promise<Category[]> | null = null;
let lastFetchedAt = 0;
const listeners = new Set<(value: CategorySnapshot) => void>();
const CATEGORY_CACHE_MS = 5 * 60 * 1000;
const CATEGORY_ERROR_COOLDOWN_MS = 60 * 1000;

function publish(value: CategorySnapshot) {
  snapshot = value;
  listeners.forEach((listener) => listener(snapshot));
}

function loadCategories(pageUrl?: string | null) {
  if (request) return request;
  const cacheDuration = snapshot.error ? CATEGORY_ERROR_COOLDOWN_MS : CATEGORY_CACHE_MS;
  if (!pageUrl && lastFetchedAt && Date.now() - lastFetchedAt < cacheDuration) {
    return Promise.resolve(snapshot.categories);
  }

  publish({ ...snapshot, loading: true, error: false });
  request = apiClient
    .get<CategoryResponse>(pageUrl ?? ENDPOINTS.CATEGORY.LIST, {
      ...(!pageUrl ? { params: { popular: true } } : {}),
    })
    .then(({ data }) => {
      const result = listCategories(data);
      lastFetchedAt = Date.now();
      publish({
        categories: result,
        count: Array.isArray(data) ? result.length : (data.count ?? result.length),
        next: Array.isArray(data) ? null : (data.next ?? null),
        previous: Array.isArray(data) ? null : (data.previous ?? null),
        loading: false,
        error: false,
      });
      return result;
    })
    .catch((error: unknown) => {
      lastFetchedAt = Date.now();
      publish({
        categories: [],
        count: 0,
        next: null,
        previous: null,
        loading: false,
        error: true,
      });
      if (!(error instanceof Error && error.name === 'CanceledError')) {
        console.error('Unable to load course categories.', error);
      }
      return [];
    })
    .finally(() => {
      request = null;
    });
  return request;
}

function listCategories(data: CategoryResponse): Category[] {
  return Array.isArray(data) ? data : data.results;
}

export function useCategories() {
  const [state, setState] = useState(snapshot);

  useEffect(() => {
    listeners.add(setState);
    void loadCategories();
    return () => {
      listeners.delete(setState);
    };
  }, []);

  return { ...state, goToPage: (url: string | null) => void loadCategories(url) };
}
