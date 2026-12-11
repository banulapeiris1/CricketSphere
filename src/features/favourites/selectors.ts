import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '../../store';
import type { CricketCategory, FavouriteItem } from '../../types/models';
import { favKey } from './favouritesSlice';

export interface FavouriteSection {
  category: CricketCategory;
  title: string;
  data: FavouriteItem[];
}

const SECTION_ORDER: { category: CricketCategory; title: string }[] = [
  { category: 'team', title: 'Teams' },
  { category: 'player', title: 'Players' },
  { category: 'competition', title: 'Competitions' },
];

const selectItems = (state: RootState) => state.favourites.items;

export const selectIsFavourite = (state: RootState, category: CricketCategory, id: string) =>
  Boolean(state.favourites.items[favKey({ category, id })]);

export const selectFavouriteCount = (state: RootState) =>
  Object.keys(state.favourites.items).length;

// Grouped for the Favourites SectionList: fixed category order, newest first,
// empty groups left out.
export const selectFavouriteSections = createSelector([selectItems], (items) => {
  const all = Object.values(items).sort((a, b) => b.savedAt - a.savedAt);
  return SECTION_ORDER.map(({ category, title }): FavouriteSection => ({
    category,
    title,
    data: all.filter((f) => f.category === category),
  })).filter((section) => section.data.length > 0);
});
