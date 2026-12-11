import Feather from '@expo/vector-icons/Feather';
import { StyleSheet, Text, View } from 'react-native';
import { ScreenContainer } from '../../components/ScreenContainer';
import { useAppTheme } from '../../hooks/useAppTheme';
import { useAppSelector } from '../../store/hooks';

// Skeleton only. The favourites stage adds the SectionList and remove action.
export function FavouritesScreen() {
  const count = useAppSelector((s) => Object.keys(s.favourites.items).length);
  const { colors, spacing, typography } = useAppTheme();

  return (
    <ScreenContainer>
      <View style={[styles.empty, { gap: spacing.sm }]}>
        <Feather name="heart" size={40} color={colors.textMuted} />
        <Text style={[typography.body, { color: colors.textMuted }]}>
          {count === 0 ? 'No favourites yet – tap the heart on any player' : `${count} saved`}
        </Text>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
