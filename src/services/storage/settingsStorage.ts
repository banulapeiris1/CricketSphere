import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '../../constants/storageKeys';
import type { SettingsState, ThemeMode } from '../../features/settings/settingsSlice';

const VERSION = 1;
const MODES: ThemeMode[] = ['light', 'dark'];
export const DEFAULT_SETTINGS: SettingsState = { themeMode: 'light' };

interface StoredSettings extends SettingsState {
  version: typeof VERSION;
}

// App preferences only (no tokens, which stay in SecureStore).
export const settingsStorage = {
  async save(settings: SettingsState): Promise<void> {
    const value: StoredSettings = { version: VERSION, ...settings };
    await AsyncStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(value));
  },

  // Never throws: missing, corrupt or unknown values fall back to light mode.
  async load(): Promise<SettingsState> {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEYS.settings);
      if (!raw) return DEFAULT_SETTINGS;
      const parsed = JSON.parse(raw) as Partial<StoredSettings>;
      if (parsed.version !== VERSION || !MODES.includes(parsed.themeMode as ThemeMode)) {
        return DEFAULT_SETTINGS;
      }
      return { themeMode: parsed.themeMode as ThemeMode };
    } catch {
      return DEFAULT_SETTINGS;
    }
  },
};
