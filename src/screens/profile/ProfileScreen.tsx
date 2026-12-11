import { useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { AppButton } from '../../components/AppButton';
import { Avatar } from '../../components/Avatar';
import { ScreenContainer } from '../../components/ScreenContainer';
import { ThemeToggle } from '../../components/ThemeToggle';
import { endSession } from '../../features/auth/session';
import { useAppTheme } from '../../hooks/useAppTheme';
import { useAppDispatch, useAppSelector } from '../../store/hooks';

export function ProfileScreen() {
  const user = useAppSelector((s) => s.auth.user);
  const dispatch = useAppDispatch();
  const [loggingOut, setLoggingOut] = useState(false);
  const { colors, radius, spacing, typography } = useAppTheme();
  const fullName = user ? `${user.firstName} ${user.lastName}`.trim() : 'CricketSphere user';

  const logout = async () => {
    setLoggingOut(true);
    await endSession(dispatch); // RootNavigator then shows Login
  };

  const confirmLogout = () =>
    Alert.alert('Log out?', 'Your favourites stay on this device.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Log out', style: 'destructive', onPress: () => void logout() },
    ]);

  return (
    <ScreenContainer>
      <View
        style={[
          styles.card,
          { backgroundColor: colors.surface, borderRadius: radius.lg, padding: spacing.lg },
        ]}
      >
        <Avatar uri={user?.image} label={`${fullName} profile picture`} />
        <Text style={[typography.h2, { color: colors.text }]}>{fullName}</Text>
        {user ? (
          <>
            <Text style={[typography.body, { color: colors.textMuted }]}>@{user.username}</Text>
            <Text style={[typography.body, { color: colors.textMuted }]}>{user.email}</Text>
          </>
        ) : null}
      </View>
      <View style={{ marginTop: spacing.lg }}>
        <Text style={[typography.title, { color: colors.text, marginBottom: spacing.sm }]}>
          Appearance
        </Text>
        <ThemeToggle />
      </View>
      <View style={{ marginTop: spacing.lg }}>
        <AppButton title="Log out" variant="danger" onPress={confirmLogout} loading={loggingOut} />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  card: { alignItems: 'center', gap: 6 },
});
