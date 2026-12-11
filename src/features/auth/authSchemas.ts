import { z } from 'zod';

const username = z.string().trim().min(3, 'Username must be at least 3 characters');
const password = z.string().min(6, 'Password must be at least 6 characters');

export const loginSchema = z.object({ username, password });

export const registerSchema = z
  .object({
    firstName: z.string().trim().min(1, 'First name is required'),
    lastName: z.string().trim().min(1, 'Last name is required'),
    username,
    email: z.string().trim().pipe(z.email('Enter a valid email')),
    password,
    confirmPassword: z.string().min(1, 'Please confirm your password'),
  })
  .refine((v) => v.password === v.confirmPassword, {
    path: ['confirmPassword'],
    message: 'Passwords do not match',
  });

export type LoginForm = z.infer<typeof loginSchema>;
export type RegisterForm = z.infer<typeof registerSchema>;
