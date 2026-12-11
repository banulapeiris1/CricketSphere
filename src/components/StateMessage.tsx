import Feather from '@expo/vector-icons/Feather';
import type { ComponentProps } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useAppTheme } from '../hooks/useAppTheme';
import { AppButton } from './AppButton';

type Props = {
  icon: ComponentProps<typeof Feather>['name'];
  message: string;
  actionLabel?: string;
  onAction?: () => void;
  tone?: 'neutral' | 'error';
};

// Shared layout for error and empty states.
function StateMessage({ icon, message, actionLabel, onAction, tone = 'neutral' }: Props) {
  const { colors, spacing, typography } = useAppTheme();
  return (
    <View style={[styles.root, { gap: spacing.md, padding: spacing.lg }]}>
      <Feather name={icon} size={40} color={tone === 'error' ? colors.error : colors.textMuted} />
      <Text
        style={[typography.body, styles.text, { color: colors.text }]}
        accessibilityRole={tone === 'error' ? 'alert' : 'text'}
      >
        {message}
      </Text>
      {onAction && actionLabel ? (
        <View style={styles.action}>
          <AppButton title={actionLabel} variant="secondary" onPress={onAction} />
        </View>
      ) : null}
    </View>
  );
}

export function ErrorState({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <StateMessage
      tone="error"
      icon="alert-triangle"
      message={message}
      actionLabel="Retry"
      onAction={onRetry}
    />
  );
}

export function EmptyState(props: Omit<Props, 'tone'>) {
  return <StateMessage {...props} />;
}

const styles = StyleSheet.create({
  root: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  text: { textAlign: 'center' },
  action: { alignSelf: 'stretch' },
});
