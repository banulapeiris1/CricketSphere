import { useNavigation } from '@react-navigation/native';
import { useLayoutEffect } from 'react';
import { FavouriteButton } from '../components/FavouriteButton';
import type { CricketItem } from '../features/cricket/cricket.types';

// Puts the heart in the top-right of a details screen once its data is loaded.
export function useFavouriteHeader(item: CricketItem | undefined) {
  const navigation = useNavigation();
  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: item ? () => <FavouriteButton item={item} /> : undefined,
    });
  }, [navigation, item]);
}
