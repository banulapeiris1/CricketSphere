import { Text, View } from 'react-native';
import { AppButton } from '../../components/AppButton';
import { ScreenContainer } from '../../components/ScreenContainer';
import { useAppTheme } from '../../hooks/useAppTheme';
import type { HomeScreenProps } from '../../navigation/types';
import { useAppSelector } from '../../store/hooks';

// Skeleton only. The cricket API stage adds category tabs and the card list.
export function HomeScreen({ navigation }: HomeScreenProps) {
  const firstName = useAppSelector((s) => s.auth.user?.firstName);
  const { colors, spacing, typography } = useAppTheme();

  return (
    <ScreenContainer>
      <Text style={[typography.h2, { color: colors.text, marginBottom: spacing.md }]}>
        Hi, {firstName ?? 'there'}
      </Text>
      <View style={{ gap: spacing.sm }}>
        <AppButton
          title="Open a team"
          variant="secondary"
          onPress={() => navigation.navigate('TeamDetails', { id: 'sample-team' })}
        />
        <AppButton
          title="Open a player"
          variant="secondary"
          onPress={() => navigation.navigate('PlayerDetails', { id: 'sample-player' })}
        />
        <AppButton
          title="Open a competition"
          variant="secondary"
          onPress={() => navigation.navigate('CompetitionDetails', { id: 'sample-series' })}
        />
      </View>
    </ScreenContainer>
  );
}
