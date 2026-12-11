import Feather from '@expo/vector-icons/Feather';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import type { ComponentProps } from 'react';
import { selectFavouriteCount } from '../features/favourites/selectors';
import { useAppTheme } from '../hooks/useAppTheme';
import { ProfileScreen } from '../screens/profile/ProfileScreen';
import { useAppSelector } from '../store/hooks';
import { FavouritesStack } from './FavouritesStack';
import { HomeStack } from './HomeStack';
import type { MainTabParamList } from './types';

const Tab = createBottomTabNavigator<MainTabParamList>();

type FeatherName = ComponentProps<typeof Feather>['name'];

type IconProps = { color: string; size: number };

function TabIcon({ name, color, size }: IconProps & { name: FeatherName }) {
  return <Feather name={name} color={color} size={size} />;
}

export function MainTabs() {
  const { colors, touch } = useAppTheme();
  const favouriteCount = useAppSelector(selectFavouriteCount);
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarItemStyle: { minHeight: touch.min },
      }}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeStack}
        options={{
          title: 'Home',
          headerShown: false,
          tabBarIcon: ({ color, size }: IconProps) => (
            <TabIcon name="home" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="FavouritesTab"
        component={FavouritesStack}
        options={{
          title: 'Favourites',
          headerShown: false,
          tabBarBadge: favouriteCount > 0 ? favouriteCount : undefined,
          tabBarIcon: ({ color, size }: IconProps) => (
            <TabIcon name="heart" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="ProfileTab"
        component={ProfileScreen}
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, size }: IconProps) => (
            <TabIcon name="user" color={color} size={size} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}
