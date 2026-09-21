import { zodResolver } from '@hookform/resolvers/zod';
import { useGoogleLogin } from '@react-oauth/google';
import AppleSignin from 'react-apple-signin-auth';
import { useForm } from 'react-hook-form';
import { AuthShell } from '../../components/AuthShell';
import ENDPOINTS from '../../config/endpoints';
import { signupSchema, type SignupFormValues } from '../../features/auth/auth.schema';
import { apiClient, getApiErrorMessage, storeTokens } from '../../lib/api';
import { useState } from 'react';

type SocialProvider = 'google' | 'apple';

interface SocialIconProps {
  provider: SocialProvider;
}

interface AppleAuthorization {
  code?: string;
}

interface AppleSigninSuccessResponse {
  authorization?: AppleAuthorization;
}

function SocialIcon({ provider }: SocialIconProps) {
  return (
    <svg
      aria-hidden="true"
      className="size-5"
      fill="none"
      viewBox="0 0 32 32"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      {provider === 'google' ? (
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
      ) : (
        <path
          fill="currentColor"
          stroke="none"
          d="M20.14 17.15c-.03-3.3 2.7-4.9 2.83-4.98a6.1 6.1 0 0 0-4.8-2.6c-2.03-.2-3.98 1.2-5.01 1.2-1.05 0-2.64-1.17-4.34-1.14a6.4 6.4 0 0 0-5.39 3.28c-2.33 4.03-.59 9.96 1.64 13.22 1.1 1.6 2.38 3.39 4.07 3.32 1.65-.07 2.27-1.07 4.27-1.07 1.98 0 2.55 1.07 4.27 1.03 1.77-.03 2.87-1.59 3.93-3.2a13.1 13.1 0 0 0 1.79-3.7 5.74 5.74 0 0 1-3.26-5.36ZM16.85 7.42A5.82 5.82 0 0 0 18.18 3a6.06 6.06 0 0 0-3.92 2.03 5.56 5.56 0 0 0-1.36 4.23 5 5 0 0 0 3.95-1.84Z"
        />
      )}
    </svg>
  );
}

export default function SignUpPage() {
  const [message, setMessage] = useState('');
  const [messageIsError, setMessageIsError] = useState(false);
  const [socialLoading, setSocialLoading] = useState<'google' | 'apple' | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignupFormValues>({ resolver: zodResolver(signupSchema), mode: 'onBlur' });
  const onSubmit = async (values: SignupFormValues) => {
    setMessage('');
    setMessageIsError(false);
    try {
      const { email, password, username, full_name } = values;
      const [first_name, ...lastNameParts] = full_name.trim().split(/\s+/);
      await apiClient.post(ENDPOINTS.AUTH.SIGN_UP, {
        email,
        password,
        username,
        first_name,
        last_name: lastNameParts.join(' '),
      });
      setMessage('Check your email to activate your account.');
    } catch (error) {
      setMessageIsError(true);
      setMessage(getApiErrorMessage(error, 'Unable to create your account right now.'));
    }
  };

  const onSocialLogin = async (
    provider: 'google' | 'apple',
    credentials: { access_token?: string; code?: string }
  ) => {
    setMessage('');
    setMessageIsError(false);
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
      setMessageIsError(true);
      setMessage(getApiErrorMessage(error, 'No active account found with the given credentials'));
    } finally {
      setSocialLoading(null);
    }
  };
  const googleLogin = useGoogleLogin({
    onSuccess: (token) => onSocialLogin('google', { access_token: token.access_token }),
    onError: () => {
      setMessageIsError(true);
      setMessage(
        `Google sign-in was blocked. Add ${window.location.origin} to the OAuth client's Authorized JavaScript origins.`
      );
    },
  });

  const field = (name: keyof SignupFormValues, label: string, type = 'text') => (
    <div>
      <label className="mb-1.5 block text-[13px] font-semibold" htmlFor={name}>
        {label}
      </label>
      <input
        id={name}
        type={type}
        className="h-11 w-full rounded-[7px] border border-[#d4dbe5] px-3 text-sm outline-none focus:border-[#5d2ed1] focus:ring-2 focus:ring-[#5d2ed1]/10"
        {...register(name)}
      />
      {errors[name] && <p className="mt-1 text-xs text-red-600">{errors[name]?.message}</p>}
    </div>
  );
  return (
    <AuthShell title="Create your account" subtitle="Start your learning journey today">
      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)} noValidate>
        {field('full_name', 'Full name')}
        {field('username', 'Username')}
        {field('email', 'Email', 'email')}
        {field('password', 'Password', 'password')}
        <button
          disabled={isSubmitting}
          className="h-11 w-full rounded-[7px] bg-[#5d2ed1] text-sm font-semibold text-white hover:bg-[#4d24b7] disabled:opacity-70"
        >
          {isSubmitting ? 'Creating account…' : 'Create account'}
        </button>
        {message && (
          <p
            className={`text-center text-sm ${messageIsError ? 'text-red-600' : 'text-[#64748b]'}`}
            role={messageIsError ? 'alert' : 'status'}
          >
            {message}
          </p>
        )}
      </form>
      <div className="my-5 flex items-center gap-3 text-xs text-[#94a3b8]">
        <span className="h-px flex-1 bg-[#e2e8f0]" />
        <span>or continue with</span>
        <span className="h-px flex-1 bg-[#e2e8f0]" />
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {(['google', 'apple'] as const).map((provider) =>
          provider === 'apple' ? (
            <div className="relative h-11" key={provider}>
              <button
                aria-label="Continue with Apple"
                className="flex h-11 w-full items-center justify-center gap-2 rounded-[7px] border border-[#d4dbe5] bg-white text-sm font-semibold text-[#1f2937] transition hover:border-[#5d2ed1] hover:bg-[#faf9ff] focus:outline-none focus:ring-2 focus:ring-[#5d2ed1]/30 disabled:cursor-not-allowed disabled:opacity-60"
                disabled={socialLoading !== null || isSubmitting}
                type="button"
              >
                <SocialIcon provider="apple" />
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
                key={provider}
                noDefaultStyle
                uiType="light"
                onSuccess={(response: AppleSigninSuccessResponse) =>
                  onSocialLogin('apple', { code: response.authorization?.code })
                }
                onError={() => {
                  setMessageIsError(true);
                  setMessage('Unable to continue with Apple right now.');
                }}
              />
            </div>
          ) : (
            <button
              aria-label={`Continue with ${provider === 'google' ? 'Google' : 'Apple'}`}
              className="flex h-11 items-center justify-center gap-2 rounded-[7px] border border-[#d4dbe5] bg-white text-sm font-semibold text-[#1f2937] transition hover:border-[#5d2ed1] hover:bg-[#faf9ff] focus:outline-none focus:ring-2 focus:ring-[#5d2ed1]/30 disabled:cursor-not-allowed disabled:opacity-60"
              disabled={socialLoading !== null || isSubmitting}
              key={provider}
              onClick={() => (provider === 'google' ? googleLogin() : onSocialLogin(provider, {}))}
              type="button"
            >
              <SocialIcon provider={provider} />
              {socialLoading === provider
                ? 'Connecting…'
                : `Continue with ${provider === 'google' ? 'Google' : 'Apple'}`}
            </button>
          )
        )}
      </div>
      <p className="mt-5 text-center text-[13px] text-[#64748b]">
        Already have an account?{' '}
        <a className="font-semibold text-[#5d2ed1]" href="/auth/sign-in">
          Sign in
        </a>
      </p>
    </AuthShell>
  );
}
