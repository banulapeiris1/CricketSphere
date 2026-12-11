import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { FavouriteItem } from '../../types/models';

export interface FavouritesState {
  items: Record<string, FavouriteItem>;
  hydrated: boolean;
}

const initialState: FavouritesState = { items: {}, hydrated: false };

export const favKey = (item: Pick<FavouriteItem, 'category' | 'id'>) =>
  `${item.category}:${item.id}`;

const favouritesSlice = createSlice({
  name: 'favourites',
  initialState,
  reducers: {
    toggleFavourite: (state, action: PayloadAction<FavouriteItem>) => {
      const key = favKey(action.payload);
      if (state.items[key]) delete state.items[key];
      else state.items[key] = action.payload;
    },
    removeFavourite: (state, action: PayloadAction<string>) => {
      delete state.items[action.payload];
    },
    hydrateFavourites: (state, action: PayloadAction<Record<string, FavouriteItem>>) => {
      state.items = action.payload;
      state.hydrated = true;
    },
  },
});

export const { toggleFavourite, removeFavourite, hydrateFavourites } = favouritesSlice.actions;
export default favouritesSlice.reducer;
