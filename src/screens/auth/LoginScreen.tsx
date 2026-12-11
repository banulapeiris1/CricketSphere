import { StyleSheet, Text, View } from 'react-native';
import { AppButton } from '../../components/AppButton';
import { ScreenContainer } from '../../components/ScreenContainer';
import { setSession } from '../../features/auth/authSlice';
import { useAppTheme } from '../../hooks/useAppTheme';
import type { AuthScreenProps } from '../../navigation/types';
import { useAppDispatch } from '../../store/hooks';

// Skeleton only. The auth stage adds the React Hook Form + Zod form and the
// DummyJSON login mutation.
export function LoginScreen({ navigation }: AuthScreenProps<'Login'>) {
  const dispatch = useAppDispatch();
  const { colors, spacing, typography } = useAppTheme();

  const skipLogin = () =>
    dispatch(
      setSession({
        id: 0,
        username: 'dev',
        email: 'dev@example.com',
        firstName: 'Developer',
        lastName: 'Preview',
        gender: '',
        image: '',
      }),
    );

  return (
    <ScreenContainer>
      <View style={[styles.body, { gap: spacing.md }]}>
        <Text style={[typography.h2, { color: colors.text }]}>Welcome to CricketSphere</Text>
        <Text style={[typography.body, { color: colors.textMuted }]}>
          The login form arrives in the auth stage.
        </Text>
        {__DEV__ && <AppButton title="Skip login (dev only)" onPress={skipLogin} />}
        <AppButton
          title="Create account"
          variant="secondary"
          onPress={() => navigation.navigate('Register')}
        />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  body: { flex: 1, justifyContent: 'center' },
});
