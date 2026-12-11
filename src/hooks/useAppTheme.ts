import { lightColors, radius, spacing, touch, typography } from '../theme';

// Light theme only for now. The remembered dark-mode toggle (bonus, Section 18)
// will read settings.themeMode here and switch to darkColors.
export function useAppTheme() {
  return { dark: false, colors: lightColors, spacing, radius, touch, typography };
}
