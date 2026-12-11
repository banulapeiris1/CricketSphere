import AsyncStorage from '@react-native-async-storage/async-storage';
import { configureStore, createListenerMiddleware } from '@reduxjs/toolkit';
import { STORAGE_KEYS } from '../../../constants/storageKeys';
import type { store as appStore } from '../../../store';
import { rootReducer } from '../../../store/rootReducer';
import type { FavouriteItem } from '../../../types/models';
import { loadFavourites, startFavouritesListener } from '../favouritesListener';
import { favKey, removeFavourite, toggleFavourite } from '../favouritesSlice';
import { selectFavouriteSections, selectIsFavourite } from '../selectors';

const fav = (category: FavouriteItem['category'], id: string, savedAt: number): FavouriteItem => ({
  id,
  category,
  title: `${category} ${id}`,
  subtitle: 'sub',
  savedAt,
});

function makeStore() {
  const listener = createListenerMiddleware();
  startFavouritesListener(listener);
  return configureStore({
    reducer: rootReducer,
    middleware: (d) => d({ serializableCheck: false }).prepend(listener.middleware),
  }) as unknown as typeof appStore;
}

const flush = () => new Promise((resolve) => setTimeout(resolve, 0));
const stored = async () =>
  JSON.parse((await AsyncStorage.getItem(STORAGE_KEYS.favourites)) ?? 'null') as {
    items: Record<string, FavouriteItem>;
  } | null;

describe('favourites persistence', () => {
  beforeEach(() => AsyncStorage.clear());

  it('writes to AsyncStorage after add and remove', async () => {
    const store = makeStore();
    const item = fav('player', 'p1', 1);

    store.dispatch(toggleFavourite(item));
    await flush();
    expect((await stored())?.items).toEqual({ [favKey(item)]: item });

    store.dispatch(removeFavourite(favKey(item)));
    await flush();
    expect((await stored())?.items).toEqual({});
  });

  it('restores favourites on start-up (survives a restart)', async () => {
    const first = makeStore();
    first.dispatch(toggleFavourite(fav('team', 'lk', 1)));
    await flush();

    const restarted = makeStore();
    await loadFavourites(restarted.dispatch);
    expect(restarted.getState().favourites.hydrated).toBe(true);
    expect(selectIsFavourite(restarted.getState(), 'team', 'lk')).toBe(true);
  });

  it('does not write back to storage when hydrating', async () => {
    const store = makeStore();
    await loadFavourites(store.dispatch);
    await flush();
    expect(await stored()).toBeNull();
  });
});

describe('selectFavouriteSections', () => {
  it('groups by category in a fixed order, newest first, without empty groups', () => {
    const store = makeStore();
    store.dispatch(toggleFavourite(fav('competition', 'c1', 1)));
    store.dispatch(toggleFavourite(fav('team', 't1', 2)));
    store.dispatch(toggleFavourite(fav('team', 't2', 3)));

    const sections = selectFavouriteSections(store.getState());
    expect(sections.map((s) => s.title)).toEqual(['Teams', 'Competitions']);
    expect(sections[0]?.data.map((f) => f.id)).toEqual(['t2', 't1']);
  });
});
