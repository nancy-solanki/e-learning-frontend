import { ACCESS_TOKEN_KEY } from '../lib/api';

export const isAuthenticated = () =>
  typeof localStorage !== 'undefined' && Boolean(localStorage.getItem(ACCESS_TOKEN_KEY));

export function publicRoute(pathname: string) {
  return (
    pathname.startsWith('/auth/') ||
    pathname === '/activate-account' ||
    pathname.startsWith('/activate-account/') ||
    pathname === '/reset-password' ||
    pathname.startsWith('/reset-password/')
  );
}

export function privateRoute(pathname: string) {
  return pathname === '/' || pathname === '/home';
}
