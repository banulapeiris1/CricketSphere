import { Text } from 'react-native';
import { ScreenContainer } from '../../components/ScreenContainer';
import { useAppTheme } from '../../hooks/useAppTheme';
import type { DetailsScreenProps } from '../../navigation/types';

// Skeleton only. The details stage fetches the item by route.params.id
// through RTK Query.
export function CompetitionDetailsScreen({ route }: DetailsScreenProps<'CompetitionDetails'>) {
  const { colors, typography } = useAppTheme();
  return (
    <ScreenContainer>
      <Text style={[typography.body, { color: colors.text }]}>
        Competition id: {route.params.id}
      </Text>
    </ScreenContainer>
  );
}
