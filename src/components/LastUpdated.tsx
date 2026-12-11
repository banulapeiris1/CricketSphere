import Feather from '@expo/vector-icons/Feather';
import { StyleSheet, Text, View } from 'react-native';
import type { CacheMeta } from '../features/offline/cacheMeta';
import { useAppTheme } from '../hooks/useAppTheme';
import { formatTime } from '../utils/date';

// "Saved data from 10:42" when the screen shows the offline copy (FR-29).
export function LastUpdated({ cache }: { cache?: CacheMeta }) {
  const { colors, spacing, typography } = useAppTheme();
  if (!cache) return null;
  const label = cache.fromCache
    ? `Saved data from ${formatTime(cache.savedAt)}`
    : `Updated ${formatTime(cache.savedAt)}`;
  return (
    <View style={[styles.row, { gap: spacing.xs, paddingVertical: spacing.xs }]}>
      <Feather name="clock" size={12} color={colors.textMuted} />
      <Text style={[typography.caption, { color: colors.textMuted }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
});
