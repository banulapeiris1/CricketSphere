import { StyleSheet, Text, View } from 'react-native';
import { useAppTheme } from '../hooks/useAppTheme';

// One "label: value" line on a details screen. Hidden when there is no value.
export function InfoRow({ label, value }: { label: string; value?: string | number }) {
  const { colors, spacing, typography } = useAppTheme();
  if (value === undefined || value === '') return null;
  return (
    <View
      style={[
        styles.row,
        { paddingVertical: spacing.sm, borderColor: colors.surface, gap: spacing.md },
      ]}
    >
      <Text style={[typography.body, { color: colors.textMuted }]}>{label}</Text>
      <Text style={[typography.body, styles.value, { color: colors.text }]}>{String(value)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    minHeight: 48,
    alignItems: 'center',
  },
  value: { flex: 1, textAlign: 'right', fontWeight: '600' },
});
