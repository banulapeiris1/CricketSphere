import { useMemo } from 'react';
import { ScrollView } from 'react-native';
import { DetailHeader } from '../../components/DetailHeader';
import { InfoRow } from '../../components/InfoRow';
import { LoadingSkeleton } from '../../components/LoadingSkeleton';
import { ScreenContainer } from '../../components/ScreenContainer';
import { ErrorState } from '../../components/StateMessage';
import { useGetPlayerByIdQuery } from '../../features/cricket/cricketApi';
import { playerToItem } from '../../features/cricket/mappers';
import { useFavouriteHeader } from '../../hooks/useFavouriteHeader';
import type { DetailsScreenProps } from '../../navigation/types';
import { getErrorMessage } from '../../utils/errors';

export function PlayerDetailsScreen({ route }: DetailsScreenProps<'PlayerDetails'>) {
  const { data, error, isLoading, refetch } = useGetPlayerByIdQuery(route.params.id);
  useFavouriteHeader(useMemo(() => (data ? playerToItem(data) : undefined), [data]));

  return (
    <ScreenContainer>
      {isLoading ? (
        <LoadingSkeleton rows={4} />
      ) : !data ? (
        <ErrorState message={getErrorMessage(error)} onRetry={() => void refetch()} />
      ) : (
        <ScrollView>
          <DetailHeader
            icon="user"
            title={data.name}
            subtitle={[data.role, data.country].filter(Boolean).join(' · ')}
            imageUrl={data.imageUrl}
          />
          <InfoRow label="Country" value={data.country} />
          <InfoRow label="Role" value={data.role} />
          <InfoRow label="Batting style" value={data.battingStyle} />
          <InfoRow label="Bowling style" value={data.bowlingStyle} />
          <InfoRow label="Born" value={data.born} />
          <InfoRow label="Place of birth" value={data.placeOfBirth} />
        </ScrollView>
      )}
    </ScreenContainer>
  );
}
