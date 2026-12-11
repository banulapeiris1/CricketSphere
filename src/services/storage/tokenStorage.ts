import * as SecureStore from 'expo-secure-store';
import type { AuthTokens } from '../../features/auth/auth.types';

// The only file that touches auth tokens. SecureStore uses the iOS Keychain
// and Android Keystore-backed encryption; tokens never go to AsyncStorage.
const TOKENS_KEY = 'cs.auth.tokens';
const OPTIONS: SecureStore.SecureStoreOptions = {
  keychainAccessible: SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
};

const isTokens = (value: unknown): value is AuthTokens =>
  typeof value === 'object' &&
  value !== null &&
  typeof (value as AuthTokens).accessToken === 'string' &&
  typeof (value as AuthTokens).refreshToken === 'string';

export const tokenStorage = {
  async save(tokens: AuthTokens): Promise<void> {
    await SecureStore.setItemAsync(TOKENS_KEY, JSON.stringify(tokens), OPTIONS);
  },

  async load(): Promise<AuthTokens | null> {
    const raw = await SecureStore.getItemAsync(TOKENS_KEY, OPTIONS);
    if (!raw) return null;
    try {
      const parsed: unknown = JSON.parse(raw);
      return isTokens(parsed) ? parsed : null;
    } catch {
      return null;
    }
  },

  async clear(): Promise<void> {
    await SecureStore.deleteItemAsync(TOKENS_KEY, OPTIONS);
  },
};
