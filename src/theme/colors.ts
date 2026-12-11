export const palette = {
  emerald700: '#047857',
  emerald600: '#059669',
  emerald500: '#10B981',
  green200: '#BBF7D0',
  navy900: '#0B1F3A',
  navy800: '#13294B',
  slate600: '#475569',
  slate500: '#64748B',
  slate400: '#94A3B8',
  white: '#FFFFFF',
  gray100: '#F1F5F9',
  red500: '#EF4444',
  red600: '#DC2626',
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
  danger: string;
  onDanger: string;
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
  // slate500 is only ~4.3:1 on surface cards; slate600 is ~6.9:1.
  textMuted: palette.slate600,
  error: palette.red500,
  // Filled destructive buttons: white on red600 is ~4.8:1 (red500 is only ~3.7:1).
  danger: palette.red600,
  onDanger: palette.white,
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
