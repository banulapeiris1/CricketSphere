import type { BaseQueryFn, FetchArgs, FetchBaseQueryError } from '@reduxjs/toolkit/query';
import { cricketBaseQuery } from '../../services/http/cricketClient';
import { cacheStorage, makeCacheKey } from '../../services/storage/cacheStorage';
import type { CacheMeta } from './cacheMeta';

type NetworkAware = { network?: { isOnline?: boolean } };

// Only the first page of each list is kept on disk, to keep storage small;
// details are always kept.
const isCacheable = (args: FetchArgs): boolean => {
  const offset = (args.params as { offset?: unknown } | undefined)?.offset;
  return offset === undefined || offset === 0;
};

/**
 * Offline-first wrapper around the CricketData adapter:
 * - online and successful: save the raw response to disk, return it;
 * - offline: return the disk copy without trying the network;
 * - online but failed (timeout, 5xx, quota): prefer the disk copy over an error.
 * meta.fromCache / meta.savedAt let screens show "Last updated".
 */
export const cacheFallbackBaseQuery: BaseQueryFn<
  FetchArgs,
  unknown,
  FetchBaseQueryError,
  object,
  Partial<CacheMeta>
> = async (args, api, extra) => {
  const key = makeCacheKey(api.endpoint, args);
  const cacheable = isCacheable(args);
  const online = (api.getState() as NetworkAware).network?.isOnline !== false;

  const fromDisk = async () => {
    if (!cacheable) return null;
    const hit = await cacheStorage.read(key);
    return hit ? { data: hit.data, meta: { fromCache: true, savedAt: hit.savedAt } } : null;
  };

  if (!online) {
    return (
      (await fromDisk()) ?? {
        error: { status: 'FETCH_ERROR', error: 'offline' } as FetchBaseQueryError,
        meta: {},
      }
    );
  }

  const result = await cricketBaseQuery(args, api, extra);
  if (!result.error) {
    const savedAt = Date.now();
    if (cacheable) await cacheStorage.write(key, result.data, savedAt);
    return { data: result.data, meta: { fromCache: false, savedAt } };
  }

  return (await fromDisk()) ?? { error: result.error, meta: {} };
};
