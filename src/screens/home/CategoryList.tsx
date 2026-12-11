import { useCallback } from 'react';
import { ActivityIndicator, FlatList, RefreshControl, View } from 'react-native';
import { CricketCard } from '../../components/CricketCard';
import { LoadingSkeleton } from '../../components/LoadingSkeleton';
import { EmptyState, ErrorState } from '../../components/StateMessage';
import type { CricketCategory, CricketItem } from '../../features/cricket/cricket.types';
import {
  useGetCompetitionsInfiniteQuery,
  useGetPlayersInfiniteQuery,
  useGetTeamsInfiniteQuery,
} from '../../features/cricket/cricketApi';
import { useAppTheme } from '../../hooks/useAppTheme';
import { useResponsiveColumns } from '../../hooks/useResponsiveColumns';
import { getErrorMessage } from '../../utils/errors';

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
  const columns = useResponsiveColumns();
  const { colors, spacing } = useAppTheme();
  const items = data?.pages.flatMap((p) => p.items) ?? [];

  const renderItem = useCallback(
    ({ item }: { item: CricketItem }) => <CricketCard item={item} onPress={onOpen} showFavourite />,
    [onOpen],
  );
  const loadMore = () => {
    if (hasNextPage && !isFetchingNextPage && !error) void fetchNextPage();
  };

  if (isLoading) return <LoadingSkeleton />;
  if (items.length === 0 && error) {
    return <ErrorState message={getErrorMessage(error)} onRetry={() => void refetch()} />;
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
