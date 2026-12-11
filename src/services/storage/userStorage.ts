import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '../../constants/storageKeys';
import type { AuthUser } from '../../features/auth/auth.types';

// Profile only (no tokens), so the app can open offline with the user's name.
export const userStorage = {
  async save(user: AuthUser): Promise<void> {
    await AsyncStorage.setItem(STORAGE_KEYS.user, JSON.stringify(user));
  },

  async load(): Promise<AuthUser | null> {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEYS.user);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as Partial<AuthUser>;
      return typeof parsed.id === 'number' && typeof parsed.username === 'string'
        ? (parsed as AuthUser)
        : null;
    } catch {
      return null;
    }
  },

  async clear(): Promise<void> {
    await AsyncStorage.removeItem(STORAGE_KEYS.user);
  },
};
