import { StyleSheet, View } from 'react-native';
import { useAppTheme } from '../hooks/useAppTheme';

// Static placeholder cards shown on the first load (FR-13).
export function LoadingSkeleton({ rows = 6 }: { rows?: number }) {
  const { colors, radius, spacing } = useAppTheme();
  const bar = { backgroundColor: colors.background, borderRadius: radius.sm };
  return (
    <View accessibilityLabel="Loading" accessibilityRole="progressbar" style={{ gap: spacing.sm }}>
      {Array.from({ length: rows }, (_, i) => (
        <View
          key={i}
          style={[
            styles.card,
            {
              backgroundColor: colors.surface,
              borderRadius: radius.md,
              padding: spacing.md,
              gap: spacing.md,
            },
          ]}
        >
          <View style={[styles.icon, bar]} />
          <View style={[styles.lines, { gap: spacing.sm }]}>
            <View style={[styles.title, bar]} />
            <View style={[styles.subtitle, bar]} />
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', minHeight: 72 },
  icon: { width: 44, height: 32 },
  lines: { flex: 1 },
  title: { height: 14, width: '70%' },
  subtitle: { height: 10, width: '45%' },
});
