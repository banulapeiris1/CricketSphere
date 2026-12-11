import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { CompetitionDetailsScreen } from '../screens/details/CompetitionDetailsScreen';
import { PlayerDetailsScreen } from '../screens/details/PlayerDetailsScreen';
import { TeamDetailsScreen } from '../screens/details/TeamDetailsScreen';
import { HomeScreen } from '../screens/home/HomeScreen';
import type { HomeStackParamList } from './types';

const Stack = createNativeStackNavigator<HomeStackParamList>();

export function HomeStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'CricketSphere' }} />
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
