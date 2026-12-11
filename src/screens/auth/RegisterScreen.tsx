import { Text } from 'react-native';
import { AppButton } from '../../components/AppButton';
import { ScreenContainer } from '../../components/ScreenContainer';
import { useAppTheme } from '../../hooks/useAppTheme';
import type { AuthScreenProps } from '../../navigation/types';

// Skeleton only. The auth stage adds the six-field form and POST /users/add.
export function RegisterScreen({ navigation }: AuthScreenProps<'Register'>) {
  const { colors, spacing, typography } = useAppTheme();
  return (
    <ScreenContainer>
      <Text style={[typography.body, { color: colors.textMuted, marginBottom: spacing.md }]}>
        The registration form arrives in the auth stage.
      </Text>
      <AppButton title="Back to log in" onPress={() => navigation.navigate('Login')} />
    </ScreenContainer>
  );
}
