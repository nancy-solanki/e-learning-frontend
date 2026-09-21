import { zodResolver } from '@hookform/resolvers/zod';
import { useGoogleLogin } from '@react-oauth/google';
import AppleSignin from 'react-apple-signin-auth';
import { AxiosError } from 'axios';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import ENDPOINTS from '../../config/endpoints';
import { loginSchema, type LoginFormValues } from '../../features/auth/auth.schema';
import { apiClient, getApiErrorMessage, storeTokens } from '../../lib/api';

type AppleSignInResponse = {
  authorization?: {
    code?: string;
  };
};

function Icon({ type }: { type: 'mail' | 'lock' | 'cap' | 'check' | 'google' | 'apple' }) {
  const paths = {
    mail: (
      <>
        <rect x="3.75" y="6.75" width="16.5" height="10.5" rx="1" />
        <path d="m4.5 7.5 7.5 5.25 7.5-5.25" />
      </>
    ),
    lock: (
      <>
        <rect x="6" y="10" width="12" height="10" rx="2" />
        <path d="M8.5 10V7.5a3.5 3.5 0 0 1 7 0V10" />
      </>
    ),
    cap: (
      <>
        <path d="m3 12 13-6 13 6-13 6-13-6Z" />
        <path d="M8 14v6c3.5 3.25 12.5 3.25 16 0v-6M29 12v7" />
      </>
    ),
    check: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
    google: (
      <>
        <path
          fill="#4285F4"
          stroke="none"
          d="M31.36 16.36c0-1.03-.09-2.03-.26-3H16v5.68h8.61a7.37 7.37 0 0 1-3.19 4.84v4.02h5.16c3.02-2.78 4.78-6.88 4.78-11.54Z"
        />
        <path
          fill="#34A853"
          stroke="none"
          d="M16 32c4.32 0 7.95-1.43 10.6-3.9l-5.16-4.02c-1.43.96-3.26 1.53-5.44 1.53-4.18 0-7.73-2.82-9-6.62H1.67v4.14A16 16 0 0 0 16 32Z"
        />
        <path
          fill="#FBBC05"
          stroke="none"
          d="M7 18.99a9.62 9.62 0 0 1 0-5.98V8.87H1.67a16 16 0 0 0 0 14.26L7 18.99Z"
        />
        <path
          fill="#EA4335"
          stroke="none"
          d="M16 6.39c2.35 0 4.46.81 6.12 2.4l4.59-4.59C23.94 1.47 20.32 0 16 0A16 16 0 0 0 1.67 8.87L7 13.01c1.27-3.8 4.82-6.62 9-6.62Z"
        />
      </>
    ),
    apple: (
      <path
        fill="currentColor"
        stroke="none"
        d="M20.14 17.15c-.03-3.3 2.7-4.9 2.83-4.98a6.1 6.1 0 0 0-4.8-2.6c-2.03-.2-3.98 1.2-5.01 1.2-1.05 0-2.64-1.17-4.34-1.14a6.4 6.4 0 0 0-5.39 3.28c-2.33 4.03-.59 9.96 1.64 13.22 1.1 1.6 2.38 3.39 4.07 3.32 1.65-.07 2.27-1.07 4.27-1.07 1.98 0 2.55 1.07 4.27 1.03 1.77-.03 2.87-1.59 3.93-3.2a13.1 13.1 0 0 0 1.79-3.7 5.74 5.74 0 0 1-3.26-5.36ZM16.85 7.42A5.82 5.82 0 0 0 18.18 3a6.06 6.06 0 0 0-3.92 2.03 5.56 5.56 0 0 0-1.36 4.23 5 5 0 0 0 3.95-1.84Z"
      />
    ),
  };
  return (
    <svg
      aria-hidden="true"
      className={
        type === 'cap' ? 'size-8' : type === 'google' || type === 'apple' ? 'size-5' : 'size-5'
      }
      fill="none"
      viewBox="0 0 32 32"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      {paths[type]}
    </svg>
  );
}

export default function SignInPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');
  const [socialLoading, setSocialLoading] = useState<'google' | 'apple' | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    mode: 'onBlur',
  });

  const onSubmit = async (values: LoginFormValues) => {
    setSubmitMessage('');
    try {
      const response = await apiClient.post<{ access: string; refresh: string }>(
        ENDPOINTS.AUTH.SIGN_IN,
        values
      );
      storeTokens(response.data);
      window.location.assign('/');
    } catch (error) {
      setSubmitMessage(getApiErrorMessage(error, 'Unable to sign in right now. Please try again.'));
      if (!(error instanceof AxiosError)) throw error;
    }
  };

  const onSocialLogin = async (
    provider: 'google' | 'apple',
    credentials: { access_token?: string; code?: string }
  ) => {
    setSubmitMessage('');
    setSocialLoading(provider);
    try {
      const response = await apiClient.post<{ access: string; refresh: string }>(
        provider === 'google' ? ENDPOINTS.AUTH.GOOGLE : ENDPOINTS.AUTH.APPLE,
        {
          client_id:
            provider === 'google'
              ? import.meta.env.VITE_GOOGLE_CLIENT_ID
              : import.meta.env.VITE_APPLE_CLIENT_ID,
          ...credentials,
        }
      );
      storeTokens(response.data);
      window.location.assign('/');
    } catch (error) {
      setSubmitMessage(
        getApiErrorMessage(error, 'No active account found with the given credentials')
      );
      if (!(error instanceof AxiosError)) throw error;
    } finally {
      setSocialLoading(null);
    }
  };
  const googleLogin = useGoogleLogin({
    onSuccess: (token) => onSocialLogin('google', { access_token: token.access_token }),
    onError: () =>
      setSubmitMessage(
        `Google sign-in was blocked. Add ${window.location.origin} to the OAuth client's Authorized JavaScript origins.`
      ),
  });

  return (
    <main className="min-h-screen bg-white text-[#172033]">
      <div className="grid min-h-screen lg:grid-cols-[minmax(480px,48%)_1fr]">
        <section className="flex items-center justify-center px-6 py-12 sm:px-12 lg:px-20">
          <div className="w-full max-w-[398px]">
            <a
              className="mb-10 inline-flex items-center gap-2 text-sm text-[#64748b] hover:text-[#5d2ed1]"
              href="/"
            >
              <span aria-hidden="true" className="text-xl leading-none">
                ←
              </span>
              Back to home
            </a>
            <div className="mb-8 flex items-center gap-2.5 text-[#111827]">
              <Icon type="cap" />
              <span className="text-[22px] font-bold tracking-[-0.03em]">Learninfy</span>
            </div>
            <header className="mb-7">
              <h1 className="text-[25px] font-bold tracking-[-0.03em] text-[#111827]">
                Welcome back
              </h1>
              <p className="mt-1.5 text-[15px] text-[#64748b]">
                Log in to continue your learning journey
              </p>
            </header>
            <form className="space-y-4" onSubmit={handleSubmit(onSubmit)} noValidate>
              <div>
                <label
                  className="mb-1.5 block text-[13px] font-semibold text-[#1f2937]"
                  htmlFor="email"
                >
                  Email
                </label>
                <div
                  className={`flex h-11 items-center gap-2.5 rounded-[7px] border px-3 focus-within:border-[#5d2ed1] focus-within:ring-2 focus-within:ring-[#5d2ed1]/10 ${errors.email ? 'border-red-400' : 'border-[#d4dbe5]'}`}
                >
                  <span className="text-[#a7b1c0]">
                    <Icon type="mail" />
                  </span>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[#a7b1c0]"
                    {...register('email')}
                  />
                </div>
                {errors.email && (
                  <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
                )}
              </div>
              <div>
                <label
                  className="mb-1.5 block text-[13px] font-semibold text-[#1f2937]"
                  htmlFor="password"
                >
                  Password
                </label>
                <div
                  className={`flex h-11 items-center gap-2.5 rounded-[7px] border px-3 focus-within:border-[#5d2ed1] focus-within:ring-2 focus-within:ring-[#5d2ed1]/10 ${errors.password ? 'border-red-400' : 'border-[#d4dbe5]'}`}
                >
                  <span className="text-[#a7b1c0]">
                    <Icon type="lock" />
                  </span>
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    placeholder="••••••••"
                    className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[#a7b1c0]"
                    {...register('password')}
                  />
                  <button
                    type="button"
                    className="text-xs font-medium text-[#64748b] hover:text-[#5d2ed1]"
                    onClick={() => setShowPassword((visible) => !visible)}
                  >
                    {showPassword ? 'Hide' : 'Show'}
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-1 text-xs text-red-600">{errors.password.message}</p>
                )}
              </div>
              <button
                className="mt-1 h-11 w-full rounded-[7px] bg-[#5d2ed1] text-sm font-semibold text-white shadow-[0_5px_12px_rgba(93,46,209,0.2)] transition hover:bg-[#4d24b7] focus:outline-none focus:ring-2 focus:ring-[#5d2ed1] focus:ring-offset-2 disabled:opacity-70"
                disabled={isSubmitting}
                type="submit"
              >
                {isSubmitting ? 'Logging in…' : 'Log in'}
              </button>
              {submitMessage && (
                <p className="text-center text-sm text-red-600" role="alert">
                  {submitMessage}
                </p>
              )}
            </form>
            <div className="my-5 flex items-center gap-3 text-xs text-[#94a3b8]">
              <span className="h-px flex-1 bg-[#e2e8f0]" />
              <span>or continue with</span>
              <span className="h-px flex-1 bg-[#e2e8f0]" />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <button
                aria-label="Continue with Google"
                className="flex h-11 items-center justify-center gap-2 rounded-[7px] border border-[#d4dbe5] bg-white text-sm font-semibold text-[#1f2937] transition hover:border-[#5d2ed1] hover:bg-[#faf9ff] focus:outline-none focus:ring-2 focus:ring-[#5d2ed1]/30 disabled:cursor-not-allowed disabled:opacity-60"
                disabled={socialLoading !== null || isSubmitting}
                onClick={() => googleLogin()}
                type="button"
              >
                <Icon type="google" />
                {socialLoading === 'google' ? 'Connecting…' : 'Continue with Google'}
              </button>
              <div className="relative h-11">
                <button
                  aria-label="Continue with Apple"
                  className="flex h-11 w-full items-center justify-center gap-2 rounded-[7px] border border-[#d4dbe5] bg-white text-sm font-semibold text-[#1f2937] transition hover:border-[#5d2ed1] hover:bg-[#faf9ff] focus:outline-none focus:ring-2 focus:ring-[#5d2ed1]/30 disabled:cursor-not-allowed disabled:opacity-60"
                  disabled={socialLoading !== null || isSubmitting}
                  type="button"
                >
                  <Icon type="apple" />
                  {socialLoading === 'apple' ? 'Connecting…' : 'Continue with Apple'}
                </button>
                <AppleSignin
                  authOptions={{
                    clientId: import.meta.env.VITE_APPLE_CLIENT_ID,
                    scope: 'email name',
                    redirectURI: import.meta.env.VITE_APPLE_REDIRECT_URI,
                    usePopup: true,
                  }}
                  className="absolute inset-0 z-10 h-full w-full opacity-0"
                  noDefaultStyle
                  uiType="light"
                  onSuccess={(response: AppleSignInResponse) =>
                    onSocialLogin('apple', { code: response.authorization?.code })
                  }
                  onError={() => setSubmitMessage('Unable to continue with Apple right now.')}
                />
              </div>
            </div>
            <p className="mt-3 text-right text-[13px]">
              <a
                className="font-semibold text-[#5d2ed1] hover:underline"
                href="/auth/forgot-password"
              >
                Forgot password?
              </a>
            </p>
            <p className="mt-3 text-center text-[13px] text-[#64748b]">
              Don&apos;t have an account?{' '}
              <a className="font-semibold text-[#5d2ed1] hover:underline" href="/auth/sign-up">
                Sign up
              </a>
            </p>
          </div>
        </section>
        <section className="relative hidden min-h-[360px] items-center overflow-hidden rounded-t-[14px] bg-gradient-to-br from-[#211c33] via-[#2d2050] to-[#4c22b7] px-8 py-16 text-white lg:flex lg:min-h-0 lg:rounded-l-[14px] lg:rounded-tr-none lg:px-24">
          <div className="absolute -right-20 -top-24 size-80 rounded-full bg-[#7c3aed]/20 blur-3xl" />
          <div className="relative mx-auto w-full max-w-[470px]">
            <h2 className="text-[28px] font-bold tracking-[-0.03em] sm:text-[30px]">
              Keep learning, keep growing
            </h2>
            <ul className="mt-5 space-y-4 text-[15px] text-[#e6d9ff]">
              {[
                'Access 200K+ expert-led courses',
                'Learn at your own pace, on any device',
                'Earn certificates of completion',
                'Join a community of 50M+ learners',
              ].map((item) => (
                <li className="flex items-start gap-3" key={item}>
                  <span className="mt-0.5 shrink-0 text-[#c7a8ff]">
                    <Icon type="check" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}
