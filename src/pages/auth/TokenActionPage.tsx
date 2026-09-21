import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useEffect, useState } from 'react';
import { AuthShell, FormMessage } from '../../components/AuthShell';
import ENDPOINTS from '../../config/endpoints';
import { passwordSchema } from '../../features/auth/auth.schema';
import { apiClient, getApiErrorMessage } from '../../lib/api';
import type { z } from 'zod';

type Values = z.infer<typeof passwordSchema>;
export function ResetPasswordPage({ uid, token }: { uid: string; token: string }) {
  const [message, setMessage] = useState('');
  const [messageIsError, setMessageIsError] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Values>({ resolver: zodResolver(passwordSchema) });
  const onSubmit = async (values: Values) => {
    setMessage('');
    setMessageIsError(false);
    try {
      const response = await apiClient.post<{ message: string }>(
        ENDPOINTS.AUTH.RESET_PASSWORD(token, uid),
        values
      );
      setMessage(response.data.message);
    } catch (error) {
      setMessageIsError(true);
      setMessage(getApiErrorMessage(error, 'This reset link is invalid or expired.'));
    }
  };
  return (
    <AuthShell title="Set a new password" subtitle="Choose a strong password for your account">
      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        <label className="block text-[13px] font-semibold" htmlFor="password">
          New password
        </label>
        <input
          id="password"
          type="password"
          className="h-11 w-full rounded-[7px] border border-[#d4dbe5] px-3 text-sm"
          {...register('password')}
        />
        {errors.password && <p className="text-xs text-red-600">{errors.password.message}</p>}
        <button
          disabled={isSubmitting}
          className="h-11 w-full rounded-[7px] bg-[#5d2ed1] text-sm font-semibold text-white"
        >
          {isSubmitting ? 'Saving…' : 'Reset password'}
        </button>
        {message && <FormMessage error={messageIsError}>{message}</FormMessage>}
      </form>
    </AuthShell>
  );
}

export function ActivateAccountPage({ uid, token }: { uid: string; token: string }) {
  const [message, setMessage] = useState('Activating your account…');
  const [messageIsError, setMessageIsError] = useState(false);
  useEffect(() => {
    apiClient
      .post(ENDPOINTS.AUTH.ACTIVATE_ACCOUNT(uid, token))
      .then((response) => {
        setMessageIsError(false);
        setMessage(response.data.message);
      })
      .catch((error: unknown) => {
        setMessageIsError(true);
        setMessage(getApiErrorMessage(error, 'This activation link is invalid or expired.'));
      });
  }, [uid, token]);
  return (
    <AuthShell title="Activate your account" subtitle="You’re almost ready to start learning">
      <FormMessage error={messageIsError}>{message}</FormMessage>
      <p className="mt-5 text-center text-[13px]">
        <a className="font-semibold text-[#5d2ed1]" href="/auth/sign-in">
          Continue to sign in
        </a>
      </p>
    </AuthShell>
  );
}
