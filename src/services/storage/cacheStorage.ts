import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '../../constants/storageKeys';
import type { CacheEntry } from '../../types/models';

const VERSION = 1;

// Built from the endpoint name and its arguments only. The API key is added
// later by the adapter, so it can never end up in a storage key.
export const makeCacheKey = (endpoint: string, args: unknown): string =>
  `${STORAGE_KEYS.cachePrefix}${endpoint}:${JSON.stringify(args ?? null)}`;

export const cacheStorage = {
  async write<T>(key: string, data: T, now = Date.now()): Promise<void> {
    const entry: CacheEntry<T> = { version: VERSION, savedAt: now, data };
    try {
      await AsyncStorage.setItem(key, JSON.stringify(entry));
    } catch (error) {
      // A full disk must not break the screen that just loaded fine.
      console.warn('Could not save offline copy', error);
    }
  },

  // Never throws: corrupt JSON or an old version means "no cache" (NFR-08).
  async read<T>(key: string): Promise<CacheEntry<T> | null> {
    try {
      const raw = await AsyncStorage.getItem(key);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as Partial<CacheEntry<T>>;
      return parsed.version === VERSION && typeof parsed.savedAt === 'number' && 'data' in parsed
        ? (parsed as CacheEntry<T>)
        : null;
    } catch {
      return null;
    }
  },
};
