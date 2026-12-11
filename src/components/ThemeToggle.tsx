import Feather from '@expo/vector-icons/Feather';
import { StyleSheet, Switch, Text, View } from 'react-native';
import { setThemeMode } from '../features/settings/settingsSlice';
import { useAppTheme } from '../hooks/useAppTheme';
import { useAppDispatch } from '../store/hooks';

// Dark mode switch (bonus). The choice is saved by settingsListener and
// restored on the next start; the UI updates immediately.
export function ThemeToggle() {
  const dispatch = useAppDispatch();
  const { dark, colors, radius, spacing, touch, typography } = useAppTheme();

  return (
    <View
      style={[
        styles.row,
        {
          backgroundColor: colors.surface,
          borderRadius: radius.md,
          paddingHorizontal: spacing.md,
          gap: spacing.md,
          minHeight: touch.min + 8,
        },
      ]}
    >
      <Feather name={dark ? 'moon' : 'sun'} size={20} color={colors.text} />
      <Text style={[typography.body, styles.label, { color: colors.text }]}>Dark mode</Text>
      <Switch
        testID="theme-toggle"
        accessibilityLabel="Dark mode"
        value={dark}
        onValueChange={(on) => {
          dispatch(setThemeMode(on ? 'dark' : 'light'));
        }}
        trackColor={{ false: colors.textMuted, true: colors.primary }}
        thumbColor={colors.background}
        ios_backgroundColor={colors.textMuted}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  label: { flex: 1 },
});
