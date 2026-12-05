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

type CategoryResponse = Category[] | { results: Category[] };

type CategorySnapshot = {
  categories: Category[];
  loading: boolean;
  error: boolean;
};

let snapshot: CategorySnapshot = { categories: [], loading: true, error: false };
let request: Promise<Category[]> | null = null;
let lastFetchedAt = 0;
const listeners = new Set<(value: CategorySnapshot) => void>();
const CATEGORY_CACHE_MS = 5 * 60 * 1000;
const CATEGORY_ERROR_COOLDOWN_MS = 60 * 1000;

function publish(value: CategorySnapshot) {
  snapshot = value;
  listeners.forEach((listener) => listener(snapshot));
}

function loadCategories() {
  if (request) return request;
  const cacheDuration = snapshot.error ? CATEGORY_ERROR_COOLDOWN_MS : CATEGORY_CACHE_MS;
  if (lastFetchedAt && Date.now() - lastFetchedAt < cacheDuration) {
    return Promise.resolve(snapshot.categories);
  }

  publish({ ...snapshot, loading: true, error: false });
  request = apiClient
    .get<CategoryResponse>(ENDPOINTS.CATEGORY.LIST)
    .then(({ data }) => {
      const result = Array.isArray(data) ? data : data.results;
      lastFetchedAt = Date.now();
      publish({ categories: result, loading: false, error: false });
      return result;
    })
    .catch((error: unknown) => {
      lastFetchedAt = Date.now();
      publish({ categories: [], loading: false, error: true });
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

export function useCategories() {
  const [state, setState] = useState(snapshot);

  useEffect(() => {
    listeners.add(setState);
    void loadCategories();
    return () => {
      listeners.delete(setState);
    };
  }, []);

  return state;
}
