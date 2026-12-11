import type { FetchBaseQueryError } from '@reduxjs/toolkit/query';
import type { SerializedError } from '@reduxjs/toolkit';

type AnyError = FetchBaseQueryError | SerializedError | undefined | null;

const isFetchError = (e: AnyError): e is FetchBaseQueryError =>
  typeof e === 'object' && e !== null && 'status' in e;

// One place that turns any API error into a sentence a user can act on.
export function getErrorMessage(error: unknown): string {
  const e = error as AnyError;
  if (!e) return 'Something went wrong.';
  if (!isFetchError(e)) return 'Something went wrong.';

  if (e.status === 'FETCH_ERROR') return 'No internet connection.';
  if (e.status === 'CUSTOM_ERROR') return e.error;
  if (e.status === 'TIMEOUT_ERROR') return 'The server took too long. Please try again.';
  if (e.status === 400 || e.status === 401) return 'Invalid username or password.';
  if (typeof e.status === 'number' && e.status >= 500) return 'Server error. Please try later.';

  const data = 'data' in e ? (e.data as { message?: unknown } | undefined) : undefined;
  return typeof data?.message === 'string' ? data.message : 'Something went wrong.';
}

export const isNetworkError = (error: unknown): boolean => {
  const e = error as AnyError;
  return isFetchError(e) && (e.status === 'FETCH_ERROR' || e.status === 'TIMEOUT_ERROR');
};
