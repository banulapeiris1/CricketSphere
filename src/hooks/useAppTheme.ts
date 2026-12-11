import { useAppSelector } from '../store/hooks';
import { darkColors, lightColors, radius, spacing, touch, typography } from '../theme';

// Every screen and component reads colours from here, so changing
// settings.themeMode re-renders the whole app in the new theme at once.
export function useAppTheme() {
  const dark = useAppSelector((s) => s.settings.themeMode === 'dark');
  return { dark, colors: dark ? darkColors : lightColors, spacing, radius, touch, typography };
}
