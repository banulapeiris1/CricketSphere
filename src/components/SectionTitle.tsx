import { Text } from 'react-native';
import { useAppTheme } from '../hooks/useAppTheme';

export function SectionTitle({ children }: { children: string }) {
  const { colors, spacing, typography } = useAppTheme();
  return (
    <Text
      accessibilityRole="header"
      style={[
        typography.title,
        { color: colors.text, marginTop: spacing.lg, marginBottom: spacing.sm },
      ]}
    >
      {children}
    </Text>
  );
}
