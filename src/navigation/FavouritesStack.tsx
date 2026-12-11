import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { CompetitionDetailsScreen } from '../screens/details/CompetitionDetailsScreen';
import { PlayerDetailsScreen } from '../screens/details/PlayerDetailsScreen';
import { TeamDetailsScreen } from '../screens/details/TeamDetailsScreen';
import { FavouritesScreen } from '../screens/favourites/FavouritesScreen';
import type { FavouritesStackParamList } from './types';

const Stack = createNativeStackNavigator<FavouritesStackParamList>();

export function FavouritesStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Favourites"
        component={FavouritesScreen}
        options={{ title: 'Favourites' }}
      />
      <Stack.Screen name="TeamDetails" component={TeamDetailsScreen} options={{ title: 'Team' }} />
      <Stack.Screen
        name="PlayerDetails"
        component={PlayerDetailsScreen}
        options={{ title: 'Player' }}
      />
      <Stack.Screen
        name="CompetitionDetails"
        component={CompetitionDetailsScreen}
        options={{ title: 'Competition' }}
      />
    </Stack.Navigator>
  );
}
