import Feather from '@expo/vector-icons/Feather';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useAppTheme } from '../hooks/useAppTheme';
import { useAppSelector } from '../store/hooks';
import { palette } from '../theme';

export const BACK_ONLINE_MS = 2000;

// Amber strip while offline; a green "Back online" strip for 2 s afterwards,
// while networkMonitor triggers the refresh (FR-27, FR-28).
export function OfflineBanner() {
  const { isOnline, reconnectedAt } = useAppSelector((s) => s.network);
  const { colors, radius, spacing, typography } = useAppTheme();
  // Re-render once when the 2 s "Back online" window ends.
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!isOnline || reconnectedAt === null) return;
    const remaining = reconnectedAt + BACK_ONLINE_MS - Date.now();
    if (remaining <= 0) return;
    const timer = setTimeout(() => setNow(Date.now()), remaining);
    return () => clearTimeout(timer);
  }, [isOnline, reconnectedAt]);
  const showBackOnline = isOnline && reconnectedAt !== null && now < reconnectedAt + BACK_ONLINE_MS;

  if (isOnline && !showBackOnline) return null;

  const offline = !isOnline;
  return (
    <View
      testID="offline-banner"
      accessibilityRole="alert"
      accessibilityLiveRegion="polite"
      style={[
        styles.root,
        {
          backgroundColor: offline ? colors.offline : colors.accent,
          borderRadius: radius.sm,
          padding: spacing.sm,
          gap: spacing.sm,
          marginBottom: spacing.sm,
        },
      ]}
    >
      <Feather name={offline ? 'wifi-off' : 'wifi'} size={16} color={palette.navy900} />
      <Text style={[typography.caption, styles.text]}>
        {offline ? 'You’re offline – showing saved data' : 'Back online – updating…'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flexDirection: 'row', alignItems: 'center', minHeight: 40 },
  // Navy on amber / light green passes WCAG AA in both themes.
  text: { color: palette.navy900, fontWeight: '600', flex: 1 },
});
