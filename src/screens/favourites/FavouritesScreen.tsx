import { useCallback } from 'react';
import { SectionList, Text } from 'react-native';
import { CricketCard } from '../../components/CricketCard';
import { ScreenContainer } from '../../components/ScreenContainer';
import { EmptyState } from '../../components/StateMessage';
import type { CricketItem } from '../../features/cricket/cricket.types';
import {
  selectFavouriteSections,
  type FavouriteSection,
} from '../../features/favourites/selectors';
import { useAppTheme } from '../../hooks/useAppTheme';
import type { FavouritesScreenProps } from '../../navigation/types';
import { useAppSelector } from '../../store/hooks';
import type { FavouriteItem } from '../../types/models';

const DETAILS_ROUTE = {
  team: 'TeamDetails',
  player: 'PlayerDetails',
  competition: 'CompetitionDetails',
} as const;

// Reads only Redux (a local snapshot of each item), so it works fully offline.
export function FavouritesScreen({ navigation }: FavouritesScreenProps) {
  const sections = useAppSelector(selectFavouriteSections);
  const { colors, spacing, typography } = useAppTheme();

  const open = useCallback(
    (item: CricketItem) => navigation.navigate(DETAILS_ROUTE[item.category], { id: item.id }),
    [navigation],
  );

  if (sections.length === 0) {
    return (
      <ScreenContainer>
        <EmptyState
          icon="heart"
          message="No favourites yet – tap the heart on any team, player or competition."
        />
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer>
      <SectionList<FavouriteItem, FavouriteSection>
        sections={sections}
        keyExtractor={(item) => `${item.category}:${item.id}`}
        renderItem={({ item }) => <CricketCard item={item} onPress={open} showFavourite />}
        renderSectionHeader={({ section }) => (
          <Text
            accessibilityRole="header"
            style={[
              typography.title,
              {
                color: colors.text,
                backgroundColor: colors.background,
                paddingTop: spacing.md,
                paddingBottom: spacing.xs,
              },
            ]}
          >
            {`${section.title} (${section.data.length})`}
          </Text>
        )}
        contentContainerStyle={{ gap: spacing.sm, paddingBottom: spacing.lg }}
        stickySectionHeadersEnabled
      />
    </ScreenContainer>
  );
}
