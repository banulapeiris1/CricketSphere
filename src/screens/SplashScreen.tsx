import Feather from '@expo/vector-icons/Feather';
import { useEffect } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { restoreSession } from '../features/auth/session';
import { loadFavourites } from '../features/favourites/favouritesListener';
import { loadSettings } from '../features/settings/settingsListener';
import { useAppDispatch } from '../store/hooks';
import { palette, spacing, typography } from '../theme';

export function SplashScreen() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    // Theme and favourites first (fast local reads), so the first real screen
    // already has the right colours; then the session: setting auth.status
    // makes RootNavigator leave this screen.
    void Promise.all([loadSettings(dispatch), loadFavourites(dispatch)]).then(() =>
      restoreSession(dispatch),
    );
  }, [dispatch]);

  return (
    <View style={styles.root} accessibilityLabel="CricketSphere is loading">
      <Feather name="circle" size={64} color={palette.emerald500} />
      <Text style={[typography.h1, styles.title]}>CricketSphere</Text>
      <ActivityIndicator color={palette.white} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
    backgroundColor: palette.navy900,
  },
  title: { color: palette.white },
});
