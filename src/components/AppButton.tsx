import { Pressable, StyleSheet, Text } from 'react-native';
import { useAppTheme } from '../hooks/useAppTheme';

type Props = {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'danger';
  accessibilityHint?: string;
};

export function AppButton({ title, onPress, variant = 'primary', accessibilityHint }: Props) {
  const { colors, radius, spacing, touch, typography } = useAppTheme();
  const background =
    variant === 'primary' ? colors.primary : variant === 'danger' ? colors.error : colors.surface;
  const foreground = variant === 'secondary' ? colors.text : colors.onPrimary;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityHint={accessibilityHint}
      style={({ pressed }) => [
        styles.base,
        {
          backgroundColor: background,
          borderRadius: radius.md,
          minHeight: touch.min,
          paddingHorizontal: spacing.md,
          opacity: pressed ? 0.85 : 1,
        },
      ]}
    >
      <Text style={[typography.title, { color: foreground }]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: { alignItems: 'center', justifyContent: 'center' },
});
