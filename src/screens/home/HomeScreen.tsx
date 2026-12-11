import { useCallback, useState } from 'react';
import { Text, View } from 'react-native';
import { CategoryTabs } from '../../components/CategoryTabs';
import { ScreenContainer } from '../../components/ScreenContainer';
import type { CricketCategory, CricketItem } from '../../features/cricket/cricket.types';
import { useAppTheme } from '../../hooks/useAppTheme';
import type { HomeScreenProps } from '../../navigation/types';
import { useAppSelector } from '../../store/hooks';
import { CategoryList } from './CategoryList';

const DETAILS_ROUTE = {
  team: 'TeamDetails',
  player: 'PlayerDetails',
  competition: 'CompetitionDetails',
} as const;

export function HomeScreen({ navigation }: HomeScreenProps) {
  const firstName = useAppSelector((s) => s.auth.user?.firstName);
  const [category, setCategory] = useState<CricketCategory>('team');
  const { colors, spacing, typography } = useAppTheme();

  const openItem = useCallback(
    (item: CricketItem) => navigation.navigate(DETAILS_ROUTE[item.category], { id: item.id }),
    [navigation],
  );

  return (
    <ScreenContainer>
      <View style={{ gap: spacing.md, marginBottom: spacing.md }}>
        <Text style={[typography.h2, { color: colors.text }]} accessibilityRole="header">
          Hi, {firstName ?? 'there'}
        </Text>
        <CategoryTabs value={category} onChange={setCategory} />
      </View>
      <CategoryList key={category} category={category} onOpen={openItem} />
    </ScreenContainer>
  );
}
