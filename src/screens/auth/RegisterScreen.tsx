import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm, type FieldPath } from 'react-hook-form';
import { Alert, Text, type TextInputProps } from 'react-native';
import type { ComponentProps } from 'react';
import { AppButton } from '../../components/AppButton';
import { AppTextInput } from '../../components/AppTextInput';
import { FormMessage } from '../../components/FormMessage';
import { FormScreen } from '../../components/FormScreen';
import { useRegisterMutation } from '../../features/auth/authApi';
import { registerSchema, type RegisterForm } from '../../features/auth/authSchemas';
import { useAppTheme } from '../../hooks/useAppTheme';
import type { AuthScreenProps } from '../../navigation/types';
import { getErrorMessage } from '../../utils/errors';

type FieldConfig = {
  name: FieldPath<RegisterForm>;
  label: string;
  icon: ComponentProps<typeof AppTextInput>['icon'];
  password?: boolean;
  input?: TextInputProps;
};

const FIELDS: FieldConfig[] = [
  { name: 'firstName', label: 'First name', icon: 'user', input: { autoComplete: 'given-name' } },
  { name: 'lastName', label: 'Last name', icon: 'user', input: { autoComplete: 'family-name' } },
  {
    name: 'username',
    label: 'Username',
    icon: 'at-sign',
    input: { autoCapitalize: 'none', autoCorrect: false, autoComplete: 'username-new' },
  },
  {
    name: 'email',
    label: 'Email',
    icon: 'mail',
    input: { autoCapitalize: 'none', keyboardType: 'email-address', autoComplete: 'email' },
  },
  { name: 'password', label: 'Password', icon: 'lock', password: true },
  { name: 'confirmPassword', label: 'Confirm password', icon: 'lock', password: true },
];

export function RegisterScreen({ navigation }: AuthScreenProps<'Register'>) {
  const [register, { isLoading, error }] = useRegisterMutation();
  const { colors, typography } = useAppTheme();

  const { control, handleSubmit, formState } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const onSubmit = handleSubmit(async ({ confirmPassword: _confirm, ...values }) => {
    try {
      await register(values).unwrap();
      Alert.alert('Account created', 'You can now log in.');
      navigation.navigate('Login', { prefillUsername: values.username });
    } catch {
      // The mutation's error state drives the banner below.
    }
  });

  return (
    <FormScreen>
      <Text style={[typography.body, { color: colors.textMuted }]}>
        Create a CricketSphere account to save your favourite teams and players.
      </Text>
      {error ? <FormMessage message={getErrorMessage(error)} /> : null}

      {FIELDS.map((f) => (
        <Controller
          key={f.name}
          control={control}
          name={f.name}
          render={({ field }) => (
            <AppTextInput
              {...f.input}
              label={f.label}
              icon={f.icon}
              password={f.password}
              autoCapitalize={f.password ? 'none' : f.input?.autoCapitalize}
              value={field.value}
              onBlur={field.onBlur}
              onChangeText={field.onChange}
              error={formState.errors[f.name]?.message}
            />
          )}
        />
      ))}

      <AppButton title="Create account" onPress={() => void onSubmit()} loading={isLoading} />
      <AppButton
        title="I already have an account"
        variant="secondary"
        onPress={() => navigation.navigate('Login')}
      />
    </FormScreen>
  );
}
