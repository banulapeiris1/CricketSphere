export const palette = {
  emerald700: '#047857',
  emerald600: '#059669',
  emerald500: '#10B981',
  green200: '#BBF7D0',
  navy900: '#0B1F3A',
  navy800: '#13294B',
  slate500: '#64748B',
  slate400: '#94A3B8',
  white: '#FFFFFF',
  gray100: '#F1F5F9',
  red500: '#EF4444',
  amber500: '#F59E0B',
} as const;

export interface ThemeColors {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  surface: string;
  text: string;
  textMuted: string;
  error: string;
  offline: string;
  onPrimary: string;
}

// White on emerald700 is ~5.5:1 (WCAG AA). emerald600 is only ~3.8:1, so it is
// kept for icons and large text, never small button labels.
export const lightColors: ThemeColors = {
  primary: palette.emerald700,
  secondary: palette.navy900,
  accent: palette.green200,
  background: palette.white,
  surface: palette.gray100,
  text: palette.navy900,
  textMuted: palette.slate500,
  error: palette.red500,
  offline: palette.amber500,
  onPrimary: palette.white,
};

export const darkColors: ThemeColors = {
  ...lightColors,
  primary: palette.emerald500,
  background: palette.navy900,
  surface: palette.navy800,
  text: palette.white,
  textMuted: palette.slate400,
  onPrimary: palette.navy900,
};
