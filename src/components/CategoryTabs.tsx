import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { CricketCategory } from '../features/cricket/cricket.types';
import { useAppTheme } from '../hooks/useAppTheme';

export const CATEGORIES: { key: CricketCategory; label: string }[] = [
  { key: 'team', label: 'Teams' },
  { key: 'player', label: 'Players' },
  { key: 'competition', label: 'Competitions' },
];

type Props = { value: CricketCategory; onChange: (category: CricketCategory) => void };

export function CategoryTabs({ value, onChange }: Props) {
  const { colors, radius, spacing, touch, typography } = useAppTheme();
  return (
    <View
      accessibilityRole="tablist"
      style={[
        styles.row,
        { backgroundColor: colors.surface, borderRadius: radius.pill, padding: 4 },
      ]}
    >
      {CATEGORIES.map(({ key, label }) => {
        const selected = key === value;
        return (
          <Pressable
            key={key}
            onPress={() => onChange(key)}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            style={[
              styles.tab,
              {
                minHeight: touch.min - 8,
                borderRadius: radius.pill,
                paddingHorizontal: spacing.sm,
                backgroundColor: selected ? colors.primary : 'transparent',
              },
            ]}
            hitSlop={4}
          >
            <Text
              style={[
                typography.caption,
                styles.label,
                { color: selected ? colors.onPrimary : colors.text },
              ]}
            >
              {label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row' },
  tab: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  label: { fontWeight: '600' },
});
