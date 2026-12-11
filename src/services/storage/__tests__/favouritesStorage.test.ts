import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '../../../constants/storageKeys';
import type { FavouriteItem } from '../../../types/models';
import { favouritesStorage } from '../favouritesStorage';

const item: FavouriteItem = {
  id: 'p1',
  category: 'player',
  title: 'Virat Kohli',
  subtitle: 'Batsman · India',
  savedAt: 1000,
};

describe('favouritesStorage', () => {
  beforeEach(() => AsyncStorage.clear());

  it('round-trips favourites with a version stamp', async () => {
    await favouritesStorage.save({ 'player:p1': item });
    const raw = JSON.parse((await AsyncStorage.getItem(STORAGE_KEYS.favourites)) ?? '{}');
    expect(raw.version).toBe(1);
    expect(await favouritesStorage.load()).toEqual({ 'player:p1': item });
  });

  it('returns an empty set when nothing is saved', async () => {
    expect(await favouritesStorage.load()).toEqual({});
  });

  it('ignores corrupt JSON and old versions', async () => {
    await AsyncStorage.setItem(STORAGE_KEYS.favourites, '{not json');
    expect(await favouritesStorage.load()).toEqual({});
    await AsyncStorage.setItem(
      STORAGE_KEYS.favourites,
      JSON.stringify({ version: 0, items: { 'player:p1': item } }),
    );
    expect(await favouritesStorage.load()).toEqual({});
  });

  it('drops malformed entries but keeps valid ones', async () => {
    await AsyncStorage.setItem(
      STORAGE_KEYS.favourites,
      JSON.stringify({
        version: 1,
        items: { 'player:p1': item, bad: { id: 'x', category: 'planet', title: 'X' } },
      }),
    );
    expect(await favouritesStorage.load()).toEqual({ 'player:p1': item });
  });
});
