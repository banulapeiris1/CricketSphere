import { Alert, Text, View } from 'react-native';
import { AppButton } from '../../components/AppButton';
import { ScreenContainer } from '../../components/ScreenContainer';
import { clearSession } from '../../features/auth/authSlice';
import { useAppTheme } from '../../hooks/useAppTheme';
import { useAppDispatch, useAppSelector } from '../../store/hooks';

// Skeleton only. The auth stage adds the avatar and clears SecureStore on logout.
export function ProfileScreen() {
  const user = useAppSelector((s) => s.auth.user);
  const dispatch = useAppDispatch();
  const { colors, spacing, typography } = useAppTheme();

  const confirmLogout = () =>
    Alert.alert('Log out?', 'Your favourites stay on this device.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Log out', style: 'destructive', onPress: () => dispatch(clearSession()) },
    ]);

  return (
    <ScreenContainer>
      <View style={{ gap: spacing.xs, marginBottom: spacing.lg }}>
        <Text style={[typography.h2, { color: colors.text }]}>
          {user ? `${user.firstName} ${user.lastName}` : 'Guest'}
        </Text>
        {user && (
          <Text style={[typography.body, { color: colors.textMuted }]}>
            @{user.username} · {user.email}
          </Text>
        )}
      </View>
      <AppButton title="Log out" variant="danger" onPress={confirmLogout} />
    </ScreenContainer>
  );
}
