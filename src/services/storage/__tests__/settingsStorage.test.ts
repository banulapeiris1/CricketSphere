import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '../../../constants/storageKeys';
import { settingsStorage } from '../settingsStorage';

describe('settingsStorage', () => {
  beforeEach(() => AsyncStorage.clear());

  it('defaults to light mode for first-time users', async () => {
    expect(await settingsStorage.load()).toEqual({ themeMode: 'light' });
  });

  it('round-trips the saved theme', async () => {
    await settingsStorage.save({ themeMode: 'dark' });
    expect(await settingsStorage.load()).toEqual({ themeMode: 'dark' });
  });

  it('falls back to light for corrupt JSON, old versions and unknown modes', async () => {
    await AsyncStorage.setItem(STORAGE_KEYS.settings, '{oops');
    expect(await settingsStorage.load()).toEqual({ themeMode: 'light' });
    await AsyncStorage.setItem(
      STORAGE_KEYS.settings,
      JSON.stringify({ version: 0, themeMode: 'dark' }),
    );
    expect(await settingsStorage.load()).toEqual({ themeMode: 'light' });
    await AsyncStorage.setItem(
      STORAGE_KEYS.settings,
      JSON.stringify({ version: 1, themeMode: 'neon' }),
    );
    expect(await settingsStorage.load()).toEqual({ themeMode: 'light' });
  });
});
