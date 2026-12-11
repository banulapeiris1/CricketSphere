import { DefaultTheme, NavigationContainer, type Theme } from '@react-navigation/native';
import { useAppTheme } from '../hooks/useAppTheme';
import { SplashScreen } from '../screens/SplashScreen';
import { useAppSelector } from '../store/hooks';
import { AuthStack } from './AuthStack';
import { MainTabs } from './MainTabs';

// The tree is chosen from auth.status, so after logout the Main tabs are
// unmounted and the back button cannot return to them.
export function RootNavigator() {
  const status = useAppSelector((s) => s.auth.status);
  const { colors } = useAppTheme();

  const navTheme: Theme = {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      primary: colors.primary,
      background: colors.background,
      card: colors.background,
      text: colors.text,
    },
  };

  if (status === 'restoring') return <SplashScreen />;

  return (
    <NavigationContainer theme={navTheme}>
      {status === 'signedIn' ? <MainTabs /> : <AuthStack />}
    </NavigationContainer>
  );
}
