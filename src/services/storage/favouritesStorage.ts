import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '../../constants/storageKeys';
import type { CricketCategory, FavouriteItem } from '../../types/models';

const VERSION = 1;
const CATEGORIES: CricketCategory[] = ['team', 'player', 'competition'];

interface StoredFavourites {
  version: typeof VERSION;
  items: Record<string, FavouriteItem>;
}

const isFavourite = (v: unknown): v is FavouriteItem => {
  const f = v as Partial<FavouriteItem> | null;
  return (
    typeof f === 'object' &&
    f !== null &&
    typeof f.id === 'string' &&
    typeof f.title === 'string' &&
    typeof f.subtitle === 'string' &&
    typeof f.savedAt === 'number' &&
    CATEGORIES.includes(f.category as CricketCategory)
  );
};

// Favourites are device data (no tokens): a snapshot of each item so the
// Favourites tab works with no network at all.
export const favouritesStorage = {
  async save(items: Record<string, FavouriteItem>): Promise<void> {
    const value: StoredFavourites = { version: VERSION, items };
    await AsyncStorage.setItem(STORAGE_KEYS.favourites, JSON.stringify(value));
  },

  // Never throws: corrupt JSON, an old version or bad entries are ignored.
  async load(): Promise<Record<string, FavouriteItem>> {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEYS.favourites);
      if (!raw) return {};
      const parsed = JSON.parse(raw) as Partial<StoredFavourites>;
      if (parsed.version !== VERSION || typeof parsed.items !== 'object' || !parsed.items) {
        return {};
      }
      return Object.fromEntries(Object.entries(parsed.items).filter(([, v]) => isFavourite(v)));
    } catch {
      return {};
    }
  },
};
