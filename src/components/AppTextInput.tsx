import Feather from '@expo/vector-icons/Feather';
import { useState, type ComponentProps } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native';
import { useAppTheme } from '../hooks/useAppTheme';

type Props = Omit<TextInputProps, 'style'> & {
  label: string;
  icon: ComponentProps<typeof Feather>['name'];
  error?: string;
  // Adds the show/hide toggle and hides the text by default.
  password?: boolean;
};

export function AppTextInput({ label, icon, error, password, ...inputProps }: Props) {
  const { colors, radius, spacing, touch, typography } = useAppTheme();
  const [hidden, setHidden] = useState(true);
  const borderColor = error ? colors.error : colors.surface;

  return (
    <View style={{ gap: spacing.xs }}>
      <Text style={[typography.caption, { color: colors.text }]}>{label}</Text>
      <View
        style={[
          styles.field,
          {
            backgroundColor: colors.surface,
            borderColor,
            borderRadius: radius.md,
            minHeight: touch.min,
            paddingHorizontal: spacing.md,
            gap: spacing.sm,
          },
        ]}
      >
        <Feather name={icon} size={18} color={colors.textMuted} />
        <TextInput
          {...inputProps}
          accessibilityLabel={label}
          secureTextEntry={password ? hidden : inputProps.secureTextEntry}
          placeholderTextColor={colors.textMuted}
          style={[typography.body, styles.input, { color: colors.text }]}
        />
        {password && (
          <Pressable
            onPress={() => setHidden((h) => !h)}
            accessibilityRole="button"
            accessibilityLabel={hidden ? 'Show password' : 'Hide password'}
            // 18 pt icon + 15 pt on each side = 48 dp touch target.
            hitSlop={15}
          >
            <Feather name={hidden ? 'eye' : 'eye-off'} size={18} color={colors.textMuted} />
          </Pressable>
        )}
      </View>
      {error ? (
        <Text
          style={[typography.caption, { color: colors.error }]}
          accessibilityLiveRegion="polite"
        >
          {error}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  field: { flexDirection: 'row', alignItems: 'center', borderWidth: 1 },
  input: { flex: 1, paddingVertical: 10 },
});
