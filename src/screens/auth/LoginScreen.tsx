import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { Text } from 'react-native';
import { AppButton } from '../../components/AppButton';
import { AppTextInput } from '../../components/AppTextInput';
import { FormMessage } from '../../components/FormMessage';
import { FormScreen } from '../../components/FormScreen';
import { useLoginMutation } from '../../features/auth/authApi';
import { loginSchema, type LoginForm } from '../../features/auth/authSchemas';
import { startSession } from '../../features/auth/session';
import { useAppTheme } from '../../hooks/useAppTheme';
import type { AuthScreenProps } from '../../navigation/types';
import { useAppDispatch } from '../../store/hooks';
import { getErrorMessage } from '../../utils/errors';

export function LoginScreen({ navigation, route }: AuthScreenProps<'Login'>) {
  const prefill = route.params?.prefillUsername;
  const dispatch = useAppDispatch();
  const [login, { isLoading, error, reset: resetRequest }] = useLoginMutation();
  const { colors, typography } = useAppTheme();

  const { control, handleSubmit, setValue, resetField, formState } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: prefill ?? '', password: '' },
  });

  // Coming back from Register updates the params of this mounted screen.
  useEffect(() => {
    if (prefill) setValue('username', prefill);
  }, [prefill, setValue]);

  const onSubmit = handleSubmit(async (values) => {
    try {
      const response = await login(values).unwrap();
      await startSession(dispatch, response); // RootNavigator then shows Home
    } catch {
      // The mutation's error state drives the banner below.
    } finally {
      resetField('password'); // never keep the password after a submit
    }
  });

  return (
    <FormScreen>
      <Text style={[typography.h1, { color: colors.text }]} accessibilityRole="header">
        Welcome back
      </Text>
      <Text style={[typography.body, { color: colors.textMuted }]}>
        Log in to explore teams, players and competitions.
      </Text>

      {prefill ? (
        <FormMessage
          tone="info"
          message="Demo server: new accounts are not saved. Please log in with a DummyJSON test account."
        />
      ) : null}
      {error ? <FormMessage message={getErrorMessage(error)} /> : null}

      <Controller
        control={control}
        name="username"
        render={({ field }) => (
          <AppTextInput
            label="Username"
            icon="user"
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="username"
            textContentType="username"
            value={field.value}
            onBlur={field.onBlur}
            onChangeText={(text) => {
              resetRequest();
              field.onChange(text);
            }}
            error={formState.errors.username?.message}
          />
        )}
      />
      <Controller
        control={control}
        name="password"
        render={({ field }) => (
          <AppTextInput
            label="Password"
            icon="lock"
            password
            autoCapitalize="none"
            autoComplete="current-password"
            textContentType="password"
            value={field.value}
            onBlur={field.onBlur}
            onChangeText={field.onChange}
            onSubmitEditing={() => void onSubmit()}
            returnKeyType="go"
            error={formState.errors.password?.message}
          />
        )}
      />

      <AppButton title="Log in" onPress={() => void onSubmit()} loading={isLoading} />
      <AppButton
        title="Create account"
        variant="secondary"
        onPress={() => navigation.navigate('Register')}
      />
    </FormScreen>
  );
}
