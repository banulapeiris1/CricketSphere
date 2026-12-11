import type { FavouriteItem } from '../../../types/models';
import reducer, { favKey, hydrateFavourites, toggleFavourite } from '../favouritesSlice';

const item: FavouriteItem = {
  id: 'p1',
  category: 'player',
  title: 'Test Player',
  subtitle: 'Batter',
  savedAt: 1,
};

describe('favouritesSlice', () => {
  it('adds then removes on toggle', () => {
    let state = reducer(undefined, toggleFavourite(item));
    expect(state.items[favKey(item)]).toEqual(item);
    state = reducer(state, toggleFavourite(item));
    expect(Object.keys(state.items)).toHaveLength(0);
  });

  it('hydrates from storage', () => {
    const state = reducer(undefined, hydrateFavourites({ [favKey(item)]: item }));
    expect(state.hydrated).toBe(true);
    expect(Object.values(state.items)).toHaveLength(1);
  });
});
