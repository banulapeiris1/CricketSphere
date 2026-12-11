import {
  fetchBaseQuery,
  type BaseQueryFn,
  type FetchArgs,
  type FetchBaseQueryError,
  type FetchBaseQueryMeta,
} from '@reduxjs/toolkit/query';
import { CRICKET_API_BASE_URL, CRICKET_API_KEY, REQUEST_TIMEOUT_MS } from '../../constants/config';
import type { CricApiResponse } from '../../features/cricket/cricket.types';

const rawQuery = fetchBaseQuery({ baseUrl: CRICKET_API_BASE_URL, timeout: REQUEST_TIMEOUT_MS });

const customError = (error: string): { error: FetchBaseQueryError } => ({
  error: { status: 'CUSTOM_ERROR', error },
});

type Body = Partial<CricApiResponse<unknown>> & { apikey?: unknown };

/**
 * The single adapter for CricketData.org (NFR-10):
 * - adds the apikey to every request;
 * - turns HTTP 200 responses whose status is not "success" into errors,
 *   so RTK Query sets isError;
 * - removes the apikey that the API echoes back, so it is never stored.
 */
export const cricketBaseQuery: BaseQueryFn<
  FetchArgs,
  unknown,
  FetchBaseQueryError,
  object,
  FetchBaseQueryMeta
> = async (args, api, extra) => {
  if (!CRICKET_API_KEY) {
    return customError('Cricket API key is missing. Add it to .env and restart Expo.');
  }

  const result = await rawQuery(
    { ...args, params: { ...(args.params ?? {}), apikey: CRICKET_API_KEY } },
    api,
    extra,
  );
  if (result.error) return { error: result.error, meta: result.meta };

  const { apikey: _apikey, ...body } = (result.data ?? {}) as Body;
  if (body.status !== 'success') {
    const info = body.info;
    const quotaReached = info !== undefined && info.hitsToday >= info.hitsLimit;
    return customError(
      quotaReached
        ? 'Daily data limit reached. Please try again tomorrow.'
        : 'The cricket data service could not answer. Please try again.',
    );
  }
  return { data: body, meta: result.meta };
};
