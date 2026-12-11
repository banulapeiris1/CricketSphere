import Feather from '@expo/vector-icons/Feather';
import { useEffect } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { clearSession } from '../features/auth/authSlice';
import { palette, spacing, typography } from '../theme';
import { useAppDispatch } from '../store/hooks';

export function SplashScreen() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    // Placeholder bootstrap. The auth stage replaces this with useBootstrap():
    // read tokens from SecureStore, load favourites and the cached user, then
    // dispatch setSession or clearSession.
    dispatch(clearSession());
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
