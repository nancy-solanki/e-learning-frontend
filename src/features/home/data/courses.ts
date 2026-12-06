import { useEffect, useState } from 'react';
import ENDPOINTS from '../../../config/endpoints';
import { apiClient } from '../../../lib/api';
import type { Course } from './homeData';

type ApiCourse = {
  id?: string | number;
  title?: string;
  name?: string;
  instructor?: string | { full_name?: string; name?: string };
  instructor_name?: string;
  rating?: number | string;
  average_rating?: number | string;
  reviews?: number | string;
  review_count?: number | string;
  price?: number | string;
  discount_price?: number | string | null;
  old_price?: number | string | null;
  category?: string | { name?: string };
  thumbnail?: string | { url?: string } | null;
  image?: string | { url?: string } | null;
  is_popular?: boolean;
  is_best_seller?: boolean;
  enrollment_status?: string;
  progress_status?: string;
  status?: string;
};

export type ApiListResponse =
  | ApiCourse[]
  | { results: ApiCourse[]; count?: number; next?: string | null; previous?: string | null };
type CourseState = {
  popular: Course[];
  bestSellers: Course[];
  enrolled: Course[];
  loading: boolean;
  error: boolean;
};

const initialState: CourseState = {
  popular: [],
  bestSellers: [],
  enrolled: [],
  loading: true,
  error: false,
};

function list(data: ApiListResponse): ApiCourse[] {
  return Array.isArray(data) ? data : data.results;
}

function valueText(value: unknown, fallback = ''): string {
  if (typeof value === 'string' || typeof value === 'number') return String(value);
  return fallback;
}

function imageUrl(value: ApiCourse['thumbnail']): string {
  if (typeof value === 'string') return value;
  return value?.url ?? '';
}

function toCourse(item: ApiCourse, tag: string): Course {
  const instructor =
    typeof item.instructor === 'string'
      ? item.instructor
      : (item.instructor?.full_name ?? item.instructor?.name ?? item.instructor_name ?? '');
  const category = typeof item.category === 'string' ? item.category : (item.category?.name ?? '');
  return {
    id: item.id,
    title: item.title ?? item.name ?? 'Untitled course',
    instructor,
    rating: valueText(item.average_rating ?? item.rating, '—'),
    reviews: valueText(item.review_count ?? item.reviews, '0'),
    price: valueText(item.discount_price ?? item.price),
    old: valueText(item.old_price),
    category,
    image: imageUrl(item.thumbnail) || imageUrl(item.image),
    tag,
    progressStatus: item.enrollment_status ?? item.progress_status ?? item.status,
  };
}

export function useCourseCollection(params: Record<string, string | boolean>) {
  const [state, setState] = useState<{
    courses: Course[];
    count: number;
    next: string | null;
    previous: string | null;
    loading: boolean;
    error: boolean;
  }>({
    courses: [],
    count: 0,
    next: null,
    previous: null,
    loading: true,
    error: false,
  });
  const queryKey = JSON.stringify(params);
  const [pageUrl, setPageUrl] = useState<string | null>(null);
  useEffect(() => {
    let active = true;
    apiClient
      .get<ApiListResponse>(pageUrl ?? ENDPOINTS.COURSE.LIST, {
        ...(!pageUrl ? { params: JSON.parse(queryKey) as typeof params } : {}),
      })
      .then(({ data }) => {
        if (active) {
          setState({
            courses: list(data).map((course) => toCourse(course, 'Course')),
            count: Array.isArray(data) ? data.length : (data.count ?? data.results.length),
            next: Array.isArray(data) ? null : (data.next ?? null),
            previous: Array.isArray(data) ? null : (data.previous ?? null),
            loading: false,
            error: false,
          });
        }
      })
      .catch(() => {
        if (active)
          setState({
            courses: [],
            count: 0,
            next: null,
            previous: null,
            loading: false,
            error: true,
          });
      });
    return () => {
      active = false;
    };
  }, [queryKey, pageUrl]);
  return { ...state, goToPage: setPageUrl };
}

export function useHomeCourses(authenticated: boolean) {
  const [state, setState] = useState<CourseState>(initialState);

  useEffect(() => {
    let active = true;
    Promise.all([
      apiClient.get<ApiListResponse>(ENDPOINTS.COURSE.LIST, { params: { popular: true } }),
      apiClient.get<ApiListResponse>(ENDPOINTS.COURSE.LIST, { params: { is_best_seller: true } }),
      ...(authenticated
        ? [apiClient.get<ApiListResponse>(ENDPOINTS.COURSE.LIST, { params: { enrolled: true } })]
        : []),
    ])
      .then(([popular, bestSellers, enrolled]) => {
        if (!active) return;
        setState({
          popular: list(popular.data).map((course) => toCourse(course, 'Popular')),
          bestSellers: list(bestSellers.data).map((course) => toCourse(course, 'Bestseller')),
          enrolled: enrolled
            ? list(enrolled.data).map((course) => toCourse(course, 'Enrolled'))
            : [],
          loading: false,
          error: false,
        });
      })
      .catch(() => {
        if (active) setState({ ...initialState, loading: false, error: true });
      });
    return () => {
      active = false;
    };
  }, [authenticated]);

  return state;
}
