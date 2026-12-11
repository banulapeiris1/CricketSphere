import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export type ThemeMode = 'light' | 'dark';

export interface SettingsState {
  themeMode: ThemeMode;
}

// Light is the default for first-time users, whatever the phone's own setting.
const initialState: SettingsState = { themeMode: 'light' };

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    // A user change: saved to AsyncStorage by settingsListener.
    setThemeMode: (state, action: PayloadAction<ThemeMode>) => {
      state.themeMode = action.payload;
    },
    // Loaded from AsyncStorage on start-up: not written back.
    hydrateSettings: (_state, action: PayloadAction<SettingsState>) => action.payload,
  },
});

export const { setThemeMode, hydrateSettings } = settingsSlice.actions;
export default settingsSlice.reducer;
