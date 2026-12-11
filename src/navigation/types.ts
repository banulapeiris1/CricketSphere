import type { CompositeScreenProps, NavigatorScreenParams } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';

export type AuthStackParamList = {
  Login: { prefillUsername?: string } | undefined;
  Register: undefined;
};

// Details screens receive only an id and fetch their own data, so they work
// the same from Home, Favourites or a deep link.
export type DetailsParams = {
  TeamDetails: { id: string };
  PlayerDetails: { id: string };
  CompetitionDetails: { id: string };
};

export type HomeStackParamList = { Home: undefined } & DetailsParams;
export type FavouritesStackParamList = { Favourites: undefined } & DetailsParams;

export type MainTabParamList = {
  HomeTab: NavigatorScreenParams<HomeStackParamList>;
  FavouritesTab: NavigatorScreenParams<FavouritesStackParamList>;
  ProfileTab: undefined;
};

export type AuthScreenProps<T extends keyof AuthStackParamList> = NativeStackScreenProps<
  AuthStackParamList,
  T
>;

export type HomeScreenProps = CompositeScreenProps<
  NativeStackScreenProps<HomeStackParamList, 'Home'>,
  BottomTabScreenProps<MainTabParamList>
>;

export type FavouritesScreenProps = CompositeScreenProps<
  NativeStackScreenProps<FavouritesStackParamList, 'Favourites'>,
  BottomTabScreenProps<MainTabParamList>
>;

// Shared by both stacks: each stack includes every DetailsParams route.
export type DetailsScreenProps<T extends keyof DetailsParams> = NativeStackScreenProps<
  DetailsParams,
  T
>;

export type ProfileScreenProps = BottomTabScreenProps<MainTabParamList, 'ProfileTab'>;

declare global {
  namespace ReactNavigation {
    interface RootParamList extends MainTabParamList, AuthStackParamList {}
  }
}
