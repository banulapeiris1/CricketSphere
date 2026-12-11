import AsyncStorage from '@react-native-async-storage/async-storage';
import type { BaseQueryApi } from '@reduxjs/toolkit/query';
import { cricketBaseQuery } from '../../../services/http/cricketClient';
import { cacheStorage, makeCacheKey } from '../../../services/storage/cacheStorage';
import { cacheFallbackBaseQuery } from '../cacheFallbackBaseQuery';

jest.mock('../../../services/http/cricketClient', () => ({ cricketBaseQuery: jest.fn() }));
const network = cricketBaseQuery as jest.MockedFunction<typeof cricketBaseQuery>;

const apiFor = (isOnline: boolean, endpoint = 'getPlayers') =>
  ({
    endpoint,
    getState: () => ({ network: { isOnline } }),
    dispatch: jest.fn(),
    signal: new AbortController().signal,
  }) as unknown as BaseQueryApi;

const firstPage = { url: '/players', params: { offset: 0 } };
const body = { status: 'success', data: [{ id: 'p1', name: 'A' }] };

describe('cacheFallbackBaseQuery', () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
    network.mockReset();
  });

  it('online: returns live data and saves the first page to disk', async () => {
    network.mockResolvedValue({ data: body });
    const result = await cacheFallbackBaseQuery(firstPage, apiFor(true), {});
    expect(result.data).toEqual(body);
    expect(result.meta?.fromCache).toBe(false);
    const saved = await cacheStorage.read(makeCacheKey('getPlayers', firstPage));
    expect(saved?.data).toEqual(body);
  });

  it('offline: returns the saved copy without calling the network', async () => {
    await cacheStorage.write(makeCacheKey('getPlayers', firstPage), body, 1234);
    const result = await cacheFallbackBaseQuery(firstPage, apiFor(false), {});
    expect(network).not.toHaveBeenCalled();
    expect(result.data).toEqual(body);
    expect(result.meta).toEqual({ fromCache: true, savedAt: 1234 });
  });

  it('online but failing: prefers the saved copy over an error', async () => {
    await cacheStorage.write(makeCacheKey('getPlayers', firstPage), body, 1);
    network.mockResolvedValue({ error: { status: 'TIMEOUT_ERROR', error: 'slow' } });
    const result = await cacheFallbackBaseQuery(firstPage, apiFor(true), {});
    expect(result.error).toBeUndefined();
    expect(result.meta?.fromCache).toBe(true);
  });

  it('offline with nothing saved: returns a network error', async () => {
    const result = await cacheFallbackBaseQuery(firstPage, apiFor(false), {});
    expect(result.error).toMatchObject({ status: 'FETCH_ERROR' });
  });

  it('does not save later pages', async () => {
    const page2 = { url: '/players', params: { offset: 25 } };
    network.mockResolvedValue({ data: body });
    await cacheFallbackBaseQuery(page2, apiFor(true), {});
    expect(await AsyncStorage.getAllKeys()).toHaveLength(0);
  });
});
