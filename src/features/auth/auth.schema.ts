import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().trim().min(1, 'Email is required').email('Enter a valid email address'),
  password: z.string(),
});
const passwordRequirements = z
  .string()
  .min(1, 'Password is required')
  .min(8, 'Password must be at least 8 characters');

export const signupSchema = loginSchema.extend({
  password: passwordRequirements,
  username: z.string().trim().min(1, 'Username is required'),
  full_name: z
    .string()
    .trim()
    .min(1, 'Full name is required')
    .refine((value) => value.split(/\s+/).length >= 2, 'Enter your first and last name'),
});
export const emailSchema = z.object({ email: loginSchema.shape.email });
export const passwordSchema = z.object({ password: passwordRequirements });

export type LoginFormValues = z.infer<typeof loginSchema>;
export type SignupFormValues = z.infer<typeof signupSchema>;
