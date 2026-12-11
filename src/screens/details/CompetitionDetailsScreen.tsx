import { useMemo } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { DetailHeader } from '../../components/DetailHeader';
import { InfoRow } from '../../components/InfoRow';
import { LastUpdated } from '../../components/LastUpdated';
import { LoadingSkeleton } from '../../components/LoadingSkeleton';
import { ScreenContainer } from '../../components/ScreenContainer';
import { SectionTitle } from '../../components/SectionTitle';
import { UnavailableState } from '../../components/UnavailableState';
import type { CompetitionDetail, MatchSummary } from '../../features/cricket/cricket.types';
import { useGetCompetitionByIdQuery } from '../../features/cricket/cricketApi';
import { competitionToItem } from '../../features/cricket/mappers';
import { useFavouriteHeader } from '../../hooks/useFavouriteHeader';
import { useAppTheme } from '../../hooks/useAppTheme';
import type { DetailsScreenProps } from '../../navigation/types';

function Header({ data }: { data: CompetitionDetail }) {
  return (
    <View>
      <DetailHeader icon="award" title={data.name} subtitle={data.dates} />
      <InfoRow label="Dates" value={data.dates} />
      <InfoRow label="Formats" value={data.formats} />
      <InfoRow label="Matches" value={data.matchCount} />
      <LastUpdated cache={data.cache} />
      {data.matches.length > 0 ? <SectionTitle>Fixtures and results</SectionTitle> : null}
    </View>
  );
}

function MatchRow({ match }: { match: MatchSummary }) {
  const { colors, radius, spacing, typography } = useAppTheme();
  return (
    <View
      style={[
        styles.match,
        { backgroundColor: colors.surface, borderRadius: radius.md, padding: spacing.md },
      ]}
    >
      <Text style={[typography.body, styles.bold, { color: colors.text }]}>{match.name}</Text>
      <Text style={[typography.caption, { color: colors.textMuted }]}>
        {[match.date, match.venue].filter(Boolean).join(' · ')}
      </Text>
      <Text style={[typography.caption, { color: colors.primary }]}>{match.status}</Text>
    </View>
  );
}

export function CompetitionDetailsScreen({ route }: DetailsScreenProps<'CompetitionDetails'>) {
  const { data, error, isLoading, refetch } = useGetCompetitionByIdQuery(route.params.id);
  useFavouriteHeader(useMemo(() => (data ? competitionToItem(data) : undefined), [data]));
  const { spacing } = useAppTheme();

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
          data={data.matches}
          keyExtractor={(m) => m.id}
          renderItem={({ item }) => <MatchRow match={item} />}
          ListHeaderComponent={<Header data={data} />}
          contentContainerStyle={{ gap: spacing.sm, paddingBottom: spacing.lg }}
        />
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  match: { gap: 4 },
  bold: { fontWeight: '600' },
});
