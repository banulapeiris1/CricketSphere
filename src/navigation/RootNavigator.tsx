import { DarkTheme, DefaultTheme, NavigationContainer, type Theme } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { useMemo } from 'react';
import { useAppTheme } from '../hooks/useAppTheme';
import { SplashScreen } from '../screens/SplashScreen';
import { useAppSelector } from '../store/hooks';
import { AuthStack } from './AuthStack';
import { MainTabs } from './MainTabs';

// The tree is chosen from auth.status, so after logout the Main tabs are
// unmounted and the back button cannot return to them.
export function RootNavigator() {
  const status = useAppSelector((s) => s.auth.status);
  const { dark, colors } = useAppTheme();

  // Headers, tab bar and screen backgrounds follow the app theme.
  const navTheme = useMemo<Theme>(() => {
    const base = dark ? DarkTheme : DefaultTheme;
    return {
      ...base,
      colors: {
        ...base.colors,
        primary: colors.primary,
        background: colors.background,
        card: colors.background,
        text: colors.text,
        border: colors.surface,
      },
    };
  }, [dark, colors]);

  if (status === 'restoring') {
    return (
      <>
        <SplashScreen />
        <StatusBar style="light" />
      </>
    );
  }

  return (
    <NavigationContainer theme={navTheme}>
      {status === 'signedIn' ? <MainTabs /> : <AuthStack />}
      {/* Follows the app's theme, not the phone's setting. */}
      <StatusBar style={dark ? 'light' : 'dark'} />
    </NavigationContainer>
  );
}
