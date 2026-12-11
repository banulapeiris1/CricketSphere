import AsyncStorage from '@react-native-async-storage/async-storage';
import { configureStore, createListenerMiddleware } from '@reduxjs/toolkit';
import { fireEvent, render, screen } from '@testing-library/react-native';
import { Text } from 'react-native';
import { Provider } from 'react-redux';
import { STORAGE_KEYS } from '../../constants/storageKeys';
import { startSettingsListener } from '../../features/settings/settingsListener';
import { useAppTheme } from '../../hooks/useAppTheme';
import { rootReducer } from '../../store/rootReducer';
import { darkColors, lightColors } from '../../theme';
import { ThemeToggle } from '../ThemeToggle';

// Shows the background colour the rest of the app would be using.
function ThemeProbe() {
  const { colors } = useAppTheme();
  return <Text testID="probe">{colors.background}</Text>;
}

async function renderToggle() {
  const listener = createListenerMiddleware();
  startSettingsListener(listener);
  const store = configureStore({
    reducer: rootReducer,
    middleware: (getDefault) =>
      getDefault({ serializableCheck: false, immutableCheck: false }).prepend(listener.middleware),
  });
  await render(
    <Provider store={store}>
      <ThemeToggle />
      <ThemeProbe />
    </Provider>,
  );
  return store;
}

describe('ThemeToggle', () => {
  beforeEach(() => AsyncStorage.clear());

  it('starts off, with the light palette', async () => {
    await renderToggle();
    expect(screen.getByTestId('theme-toggle').props.value).toBe(false);
    expect(screen.getByTestId('probe')).toHaveTextContent(lightColors.background);
  });

  it('switches the whole app to dark immediately and saves the choice', async () => {
    const store = await renderToggle();
    await fireEvent(screen.getByTestId('theme-toggle'), 'valueChange', true);

    expect(store.getState().settings.themeMode).toBe('dark');
    expect(screen.getByTestId('theme-toggle').props.value).toBe(true);
    expect(screen.getByTestId('probe')).toHaveTextContent(darkColors.background);
    expect(await AsyncStorage.getItem(STORAGE_KEYS.settings)).toContain('"dark"');
  });

  it('switches back to light', async () => {
    const store = await renderToggle();
    await fireEvent(screen.getByTestId('theme-toggle'), 'valueChange', true);
    await fireEvent(screen.getByTestId('theme-toggle'), 'valueChange', false);
    expect(store.getState().settings.themeMode).toBe('light');
    expect(screen.getByTestId('probe')).toHaveTextContent(lightColors.background);
  });
});
