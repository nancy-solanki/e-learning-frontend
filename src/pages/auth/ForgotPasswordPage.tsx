import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useState } from 'react';
import { AuthShell, FormMessage } from '../../components/AuthShell';
import ENDPOINTS from '../../config/endpoints';
import { emailSchema } from '../../features/auth/auth.schema';
import { apiClient, getApiErrorMessage } from '../../lib/api';
import type { z } from 'zod';

type Values = z.infer<typeof emailSchema>;
export default function ForgotPasswordPage() {
  const [message, setMessage] = useState('');
  const [messageIsError, setMessageIsError] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Values>({ resolver: zodResolver(emailSchema) });
  const onSubmit = async (values: Values) => {
    setMessage('');
    setMessageIsError(false);
    try {
      const response = await apiClient.post<{ message: string }>(
        ENDPOINTS.AUTH.FORGOT_PASSWORD_EMAIL,
        values
      );
      setMessage(response.data.message);
    } catch (error) {
      setMessageIsError(true);
      setMessage(getApiErrorMessage(error, 'Unable to send the reset email.'));
    }
  };
  return (
    <AuthShell title="Forgot password?" subtitle="We’ll help you get back into your account">
      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        <label className="block text-[13px] font-semibold" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          type="email"
          className="h-11 w-full rounded-[7px] border border-[#d4dbe5] px-3 text-sm"
          {...register('email')}
        />
        {errors.email && <p className="text-xs text-red-600">{errors.email.message}</p>}
        <button
          disabled={isSubmitting}
          className="h-11 w-full rounded-[7px] bg-[#5d2ed1] text-sm font-semibold text-white"
        >
          {isSubmitting ? 'Sending…' : 'Send reset link'}
        </button>
        {message && <FormMessage error={messageIsError}>{message}</FormMessage>}
      </form>
      <p className="mt-5 text-center text-[13px]">
        <a className="font-semibold text-[#5d2ed1]" href="/auth/sign-in">
          Back to sign in
        </a>
      </p>
    </AuthShell>
  );
}
