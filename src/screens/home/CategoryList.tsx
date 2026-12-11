import { useCallback } from 'react';
import { ActivityIndicator, FlatList, RefreshControl, View } from 'react-native';
import { CricketCard } from '../../components/CricketCard';
import { LastUpdated } from '../../components/LastUpdated';
import { LoadingSkeleton } from '../../components/LoadingSkeleton';
import { EmptyState } from '../../components/StateMessage';
import { UnavailableState } from '../../components/UnavailableState';
import type { CricketCategory, CricketItem } from '../../features/cricket/cricket.types';
import {
  useGetCompetitionsInfiniteQuery,
  useGetPlayersInfiniteQuery,
  useGetTeamsInfiniteQuery,
} from '../../features/cricket/cricketApi';
import { useAppTheme } from '../../hooks/useAppTheme';
import { useIsOnline } from '../../hooks/useNetworkStatus';
import { useResponsiveColumns } from '../../hooks/useResponsiveColumns';

const LIST_HOOKS = {
  team: useGetTeamsInfiniteQuery,
  player: useGetPlayersInfiniteQuery,
  competition: useGetCompetitionsInfiniteQuery,
} as const;

const keyExtractor = (item: CricketItem) => `${item.category}:${item.id}`;

type Props = { category: CricketCategory; onOpen: (item: CricketItem) => void };

// Render with key={category}: each category keeps its own hook for the
// component's whole life, which keeps the rules of hooks intact.
export function CategoryList({ category, onOpen }: Props) {
  const useList = LIST_HOOKS[category];
  const {
    data,
    error,
    isLoading,
    isFetching,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
    refetch,
  } = useList();
  const isOnline = useIsOnline();
  const columns = useResponsiveColumns();
  const { colors, spacing } = useAppTheme();
  const items = data?.pages.flatMap((p) => p.items) ?? [];

  const renderItem = useCallback(
    ({ item }: { item: CricketItem }) => <CricketCard item={item} onPress={onOpen} showFavourite />,
    [onOpen],
  );
  const loadMore = () => {
    // Offline only page 1 is saved, so do not ask for more until reconnected.
    if (isOnline && hasNextPage && !isFetchingNextPage && !error) void fetchNextPage();
  };

  if (isLoading) return <LoadingSkeleton />;
  // With saved data we never show an error screen (FR-29).
  if (items.length === 0 && error) {
    return (
      <UnavailableState
        error={error}
        onRetry={() => void refetch()}
        offlineMessage="Connect once to load cricket data."
      />
    );
  }
  if (items.length === 0) {
    return (
      <EmptyState
        icon="search"
        message="No items found."
        actionLabel="Refresh"
        onAction={() => void refetch()}
      />
    );
  }

  return (
    <FlatList
      key={columns} // FlatList cannot change numColumns on the fly
      data={items}
      keyExtractor={keyExtractor}
      renderItem={renderItem}
      numColumns={columns}
      columnWrapperStyle={columns > 1 ? { gap: spacing.sm } : undefined}
      contentContainerStyle={{ gap: spacing.sm, paddingBottom: spacing.lg }}
      ListHeaderComponent={<LastUpdated cache={data?.pages[0]?.cache} />}
      onEndReached={loadMore}
      onEndReachedThreshold={0.5}
      refreshControl={
        <RefreshControl
          refreshing={isFetching && !isFetchingNextPage}
          onRefresh={() => void refetch()}
          tintColor={colors.primary}
          colors={[colors.primary]}
        />
      }
      ListFooterComponent={
        isFetchingNextPage ? (
          <View style={{ padding: spacing.md }}>
            <ActivityIndicator color={colors.primary} />
          </View>
        ) : undefined
      }
    />
  );
}
