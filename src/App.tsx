import { GoogleOAuthProvider } from '@react-oauth/google';
import type { ReactNode } from 'react';
import SignInPage from './pages/auth/SignInPage';
import SignUpPage from './pages/auth/SignUpPage';
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage';
import { ActivateAccountPage, ResetPasswordPage } from './pages/auth/TokenActionPage';
import HomePage from './pages/HomePage';
import ProfilePage from './pages/ProfilePage';
import CoursesPage from './pages/CoursesPage';
import MyLearningPage from './pages/MyLearningPage';
import { privateRoute } from './routes/middleware';
import { useAuthSession } from './features/auth/useAuthSession';

function tokenRoute(pathname: string, prefix: string) {
  const parts = pathname.split('/').filter(Boolean);
  return parts[0] === prefix && parts.length >= 3 ? { uid: parts[1], token: parts[2] } : null;
}

export default function App() {
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
  const reset = tokenRoute(pathname, 'reset-password');
  const activation = tokenRoute(pathname, 'activate-account');
  const publicPage =
    pathname === '/auth/sign-in' ? (
      <SignInPage />
    ) : pathname === '/auth/sign-up' || pathname === '/signup' ? (
      <SignUpPage />
    ) : pathname === '/auth/forgot-password' || pathname === '/forgot-password' ? (
      <ForgotPasswordPage />
    ) : reset ? (
      <ResetPasswordPage {...reset} />
    ) : activation ? (
      <ActivateAccountPage {...activation} />
    ) : null;
  const { authenticated, loading } = useAuthSession(publicPage === null);

  if (publicPage) {
    return (
      <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID ?? ''}>
        {publicPage}
      </GoogleOAuthProvider>
    );
  }

  if (loading) {
    return (
      <main className="grid min-h-screen place-items-center text-sm text-slate-500">
        Loading your session…
      </main>
    );
  }

  let page: ReactNode;
  if (pathname === '/profile') page = authenticated ? <ProfilePage /> : <SignInPage />;
  else if (pathname === '/courses') page = <CoursesPage />;
  else if (pathname === '/my-learning') page = authenticated ? <MyLearningPage /> : <SignInPage />;
  else if (privateRoute(pathname)) page = authenticated ? <HomePage /> : <SignInPage />;
  else page = authenticated ? <HomePage /> : <SignInPage />;
  return (
    <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID ?? ''}>
      {page}
    </GoogleOAuthProvider>
  );
}
