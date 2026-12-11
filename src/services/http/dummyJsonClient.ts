import {
  fetchBaseQuery,
  type BaseQueryFn,
  type FetchArgs,
  type FetchBaseQueryError,
} from '@reduxjs/toolkit/query';
import {
  DUMMYJSON_BASE_URL,
  REQUEST_TIMEOUT_MS,
  TOKEN_LIFETIME_MINS,
} from '../../constants/config';
import type { AuthTokens } from '../../features/auth/auth.types';
import { clearSession } from '../../features/auth/authSlice';
import { tokenStorage } from '../storage/tokenStorage';

const rawQuery = fetchBaseQuery({
  baseUrl: DUMMYJSON_BASE_URL,
  timeout: REQUEST_TIMEOUT_MS,
  prepareHeaders: async (headers) => {
    const tokens = await tokenStorage.load();
    if (tokens && !headers.has('Authorization')) {
      headers.set('Authorization', `Bearer ${tokens.accessToken}`);
    }
    return headers;
  },
});

// Several requests can hit 401 at once; they all wait for one refresh call.
let refreshInFlight: Promise<boolean> | null = null;

async function refreshTokens(
  api: Parameters<BaseQueryFn>[1],
  extra: Parameters<BaseQueryFn>[2],
): Promise<boolean> {
  const tokens = await tokenStorage.load();
  if (!tokens) return false;
  const result = await rawQuery(
    {
      url: '/auth/refresh',
      method: 'POST',
      body: { refreshToken: tokens.refreshToken, expiresInMins: TOKEN_LIFETIME_MINS },
    },
    api,
    extra,
  );
  const data = result.data as Partial<AuthTokens> | undefined;
  if (data?.accessToken && data.refreshToken) {
    await tokenStorage.save({ accessToken: data.accessToken, refreshToken: data.refreshToken });
    return true;
  }
  return false;
}

const isAuthCall = (args: string | FetchArgs) => {
  const url = typeof args === 'string' ? args : args.url;
  return url.startsWith('/auth/login') || url.startsWith('/auth/refresh');
};

// On a 401 from a protected call: refresh once, retry, or end the session.
export const dummyJsonBaseQuery: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extra) => {
  let result = await rawQuery(args, api, extra);
  if (result.error?.status !== 401 || isAuthCall(args)) return result;

  refreshInFlight ??= refreshTokens(api, extra).finally(() => {
    refreshInFlight = null;
  });
  const refreshed = await refreshInFlight;

  if (refreshed) {
    result = await rawQuery(args, api, extra);
  } else {
    await tokenStorage.clear();
    api.dispatch(clearSession());
  }
  return result;
};
