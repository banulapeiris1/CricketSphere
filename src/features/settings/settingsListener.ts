import type { ListenerMiddlewareInstance } from '@reduxjs/toolkit';
import { settingsStorage } from '../../services/storage/settingsStorage';
import type { AppDispatch, RootState } from '../../store';
import { hydrateSettings, setThemeMode } from './settingsSlice';

// Mirrors user changes to AsyncStorage. Hydration is not matched, so loading
// from disk never writes straight back.
export function startSettingsListener(listener: ListenerMiddlewareInstance) {
  return listener.startListening({
    actionCreator: setThemeMode,
    effect: async (_action, api) => {
      try {
        await settingsStorage.save((api.getState() as RootState).settings);
      } catch (error) {
        // The theme still changes for this session; the next change retries.
        console.warn('Could not save settings', error);
      }
    },
  });
}

export async function loadSettings(dispatch: AppDispatch): Promise<void> {
  dispatch(hydrateSettings(await settingsStorage.load()));
}
