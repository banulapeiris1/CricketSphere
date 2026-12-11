import AsyncStorage from '@react-native-async-storage/async-storage';
import { cacheStorage, makeCacheKey } from '../cacheStorage';

describe('cacheStorage (T4)', () => {
  beforeEach(() => AsyncStorage.clear());

  it('returns what was written, with savedAt', async () => {
    const key = makeCacheKey('getPlayers', { url: '/players', params: { offset: 0 } });
    await cacheStorage.write(key, { status: 'success', data: [1, 2] }, 1000);
    const hit = await cacheStorage.read<{ data: number[] }>(key);
    expect(hit?.savedAt).toBe(1000);
    expect(hit?.data.data).toEqual([1, 2]);
  });

  it('returns null for a missing key, corrupt JSON and an old version', async () => {
    expect(await cacheStorage.read('nothing')).toBeNull();
    await AsyncStorage.setItem('k', '{not json');
    expect(await cacheStorage.read('k')).toBeNull();
    await AsyncStorage.setItem('k', JSON.stringify({ version: 0, savedAt: 1, data: {} }));
    expect(await cacheStorage.read('k')).toBeNull();
  });

  it('builds keys from the endpoint and arguments, never the API key', () => {
    const key = makeCacheKey('getPlayerById', { url: '/players_info', params: { id: 'p1' } });
    expect(key).toBe('@cs/cache/getPlayerById:{"url":"/players_info","params":{"id":"p1"}}');
    expect(key).not.toContain('apikey');
  });
});
