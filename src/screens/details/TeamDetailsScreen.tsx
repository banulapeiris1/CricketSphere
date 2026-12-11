import { useCallback, useMemo } from 'react';
import { FlatList, Text, View } from 'react-native';
import { CricketCard } from '../../components/CricketCard';
import { DetailHeader } from '../../components/DetailHeader';
import { InfoRow } from '../../components/InfoRow';
import { LastUpdated } from '../../components/LastUpdated';
import { LoadingSkeleton } from '../../components/LoadingSkeleton';
import { ScreenContainer } from '../../components/ScreenContainer';
import { SectionTitle } from '../../components/SectionTitle';
import { UnavailableState } from '../../components/UnavailableState';
import type { CricketItem, TeamDetail } from '../../features/cricket/cricket.types';
import { useGetTeamByIdQuery } from '../../features/cricket/cricketApi';
import { teamToItem } from '../../features/cricket/mappers';
import { useFavouriteHeader } from '../../hooks/useFavouriteHeader';
import { useAppTheme } from '../../hooks/useAppTheme';
import type { DetailsScreenProps } from '../../navigation/types';

function Header({ data }: { data: TeamDetail }) {
  const { colors, typography } = useAppTheme();
  return (
    <View>
      <DetailHeader icon="flag" title={data.name} imageUrl={data.flagUrl} />
      <InfoRow label="Country code" value={data.id.toUpperCase()} />
      <LastUpdated cache={data.cache} />
      <SectionTitle>{`Competitions featuring ${data.name}`}</SectionTitle>
      {data.competitions.length === 0 ? (
        <Text style={[typography.body, { color: colors.textMuted }]}>
          No competitions listed for this team.
        </Text>
      ) : null}
    </View>
  );
}

export function TeamDetailsScreen({ route, navigation }: DetailsScreenProps<'TeamDetails'>) {
  const { data, error, isLoading, refetch } = useGetTeamByIdQuery(route.params.id);
  useFavouriteHeader(useMemo(() => (data ? teamToItem(data) : undefined), [data]));
  const { spacing } = useAppTheme();

  const openCompetition = useCallback(
    (item: CricketItem) => navigation.push('CompetitionDetails', { id: item.id }),
    [navigation],
  );

  return (
    <ScreenContainer>
      {isLoading ? (
        <LoadingSkeleton rows={4} />
      ) : !data ? (
        <UnavailableState
          error={error}
          onRetry={() => void refetch()}
          offlineMessage="Not available offline yet. Open it once while online to save it."
        />
      ) : (
        <FlatList
          data={data.competitions}
          keyExtractor={(c) => c.id}
          renderItem={({ item }) => (
            <CricketCard item={item} onPress={openCompetition} showFavourite />
          )}
          ListHeaderComponent={<Header data={data} />}
          contentContainerStyle={{ gap: spacing.sm, paddingBottom: spacing.lg }}
        />
      )}
    </ScreenContainer>
  );
}
