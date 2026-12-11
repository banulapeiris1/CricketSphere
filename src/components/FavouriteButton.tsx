import Feather from '@expo/vector-icons/Feather';
import { Pressable, StyleSheet } from 'react-native';
import type { CricketItem } from '../features/cricket/cricket.types';
import { toggleFavourite } from '../features/favourites/favouritesSlice';
import { selectIsFavourite } from '../features/favourites/selectors';
import { useAppTheme } from '../hooks/useAppTheme';
import { useAppDispatch, useAppSelector } from '../store/hooks';

type Props = { item: CricketItem };

// Feather has no filled heart, so the saved state is shown with a red icon on
// a tinted circle, and announced through accessibilityState.
export function FavouriteButton({ item }: Props) {
  const dispatch = useAppDispatch();
  const saved = useAppSelector((s) => selectIsFavourite(s, item.category, item.id));
  const { colors, radius, touch } = useAppTheme();

  const toggle = () =>
    dispatch(
      toggleFavourite({
        id: item.id,
        category: item.category,
        title: item.title,
        subtitle: item.subtitle,
        imageUrl: item.imageUrl,
        savedAt: Date.now(),
      }),
    );

  return (
    <Pressable
      onPress={toggle}
      accessibilityRole="button"
      accessibilityLabel={
        saved ? `Remove ${item.title} from favourites` : `Add ${item.title} to favourites`
      }
      accessibilityState={{ selected: saved }}
      testID="favourite-button"
      style={({ pressed }) => [
        styles.button,
        {
          width: touch.min,
          height: touch.min,
          borderRadius: radius.pill,
          backgroundColor: saved ? colors.accent : 'transparent',
          opacity: pressed ? 0.7 : 1,
        },
      ]}
    >
      <Feather name="heart" size={22} color={saved ? colors.error : colors.textMuted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { alignItems: 'center', justifyContent: 'center' },
});
