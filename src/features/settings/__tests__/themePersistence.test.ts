import AsyncStorage from '@react-native-async-storage/async-storage';
import { configureStore, createListenerMiddleware } from '@reduxjs/toolkit';
import { STORAGE_KEYS } from '../../../constants/storageKeys';
import { rootReducer } from '../../../store/rootReducer';
import { loadSettings, startSettingsListener } from '../settingsListener';
import reducer, { hydrateSettings, setThemeMode } from '../settingsSlice';

// A fresh store with only the settings listener, like a fresh app launch.
function launchApp() {
  const listener = createListenerMiddleware();
  startSettingsListener(listener);
  return configureStore({
    reducer: rootReducer,
    middleware: (getDefault) =>
      getDefault({ serializableCheck: false, immutableCheck: false }).prepend(listener.middleware),
  });
}
const flush = () => new Promise((resolve) => setTimeout(resolve, 0));

describe('settingsSlice', () => {
  it('starts in light mode', () => {
    expect(reducer(undefined, { type: 'init' })).toEqual({ themeMode: 'light' });
  });

  it('switches between light and dark', () => {
    const dark = reducer(undefined, setThemeMode('dark'));
    expect(dark.themeMode).toBe('dark');
    expect(reducer(dark, setThemeMode('light')).themeMode).toBe('light');
  });
});

describe('remembered dark mode', () => {
  beforeEach(() => AsyncStorage.clear());

  it('saves the choice and restores it after a restart', async () => {
    const first = launchApp();
    first.dispatch(setThemeMode('dark'));
    await flush();
    expect(JSON.parse((await AsyncStorage.getItem(STORAGE_KEYS.settings)) ?? '{}')).toEqual({
      version: 1,
      themeMode: 'dark',
    });

    const second = launchApp(); // app restarted
    expect(second.getState().settings.themeMode).toBe('light');
    await loadSettings(second.dispatch);
    expect(second.getState().settings.themeMode).toBe('dark');
  });

  it('does not write back to storage when loading', async () => {
    const store = launchApp();
    store.dispatch(hydrateSettings({ themeMode: 'dark' }));
    await flush();
    // Only user changes are saved; loading leaves storage untouched.
    expect(await AsyncStorage.getItem(STORAGE_KEYS.settings)).toBeNull();
  });

  it('keeps light mode on first launch', async () => {
    const store = launchApp();
    await loadSettings(store.dispatch);
    expect(store.getState().settings.themeMode).toBe('light');
  });
});
