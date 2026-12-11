import Feather from '@expo/vector-icons/Feather';
import { StyleSheet, Text, View } from 'react-native';
import { useAppTheme } from '../hooks/useAppTheme';

type Props = { message: string; tone?: 'error' | 'info' };

// Banner for form-level messages: server errors, or notes such as the demo login hint.
export function FormMessage({ message, tone = 'error' }: Props) {
  const { colors, radius, spacing, typography } = useAppTheme();
  const color = tone === 'error' ? colors.error : colors.primary;
  return (
    <View
      accessibilityRole={tone === 'error' ? 'alert' : 'text'}
      accessibilityLiveRegion="polite"
      style={[
        styles.root,
        { borderColor: color, borderRadius: radius.sm, padding: spacing.sm, gap: spacing.sm },
      ]}
    >
      <Feather name={tone === 'error' ? 'alert-circle' : 'info'} size={18} color={color} />
      <Text style={[typography.caption, styles.text, { color: colors.text }]}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flexDirection: 'row', alignItems: 'center', borderWidth: 1 },
  text: { flex: 1 },
});
