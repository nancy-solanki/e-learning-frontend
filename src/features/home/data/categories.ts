import { useEffect, useState } from 'react';
import ENDPOINTS from '../../../config/endpoints';
import { apiClient } from '../../../lib/api';

export type Category = {
  id: number | string;
  name: string;
  slug: string;
  description?: string;
  image?: string | null;
};

type CategoryResponse = Category[] | { results: Category[] };

type CategorySnapshot = {
  categories: Category[];
  loading: boolean;
  error: boolean;
};

let snapshot: CategorySnapshot = { categories: [], loading: true, error: false };
let request: Promise<Category[]> | null = null;
const listeners = new Set<(value: CategorySnapshot) => void>();

function publish(value: CategorySnapshot) {
  snapshot = value;
  listeners.forEach((listener) => listener(snapshot));
}

function loadCategories() {
  if (request) return request;
  request = apiClient
    .get<CategoryResponse>(ENDPOINTS.CATEGORY.LIST)
    .then(({ data }) => {
      const result = Array.isArray(data) ? data : data.results;
      publish({ categories: result, loading: false, error: false });
      return result;
    })
    .catch((error: unknown) => {
      publish({ categories: [], loading: false, error: true });
      console.error('Unable to load course categories.', error);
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
