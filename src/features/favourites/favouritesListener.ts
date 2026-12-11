import { isAnyOf, type ListenerMiddlewareInstance } from '@reduxjs/toolkit';
import { favouritesStorage } from '../../services/storage/favouritesStorage';
import type { AppDispatch, RootState } from '../../store';
import { hydrateFavourites, removeFavourite, toggleFavourite } from './favouritesSlice';

// Redux is the single source of truth; this mirrors it to AsyncStorage after
// every user change (NFR-16). Hydration is not matched, so loading from disk
// never writes straight back.
export function startFavouritesListener(listener: ListenerMiddlewareInstance) {
  return listener.startListening({
    matcher: isAnyOf(toggleFavourite, removeFavourite),
    effect: async (_action, api) => {
      const { items } = (api.getState() as RootState).favourites;
      try {
        await favouritesStorage.save(items);
      } catch (error) {
        // The in-memory list is still correct; the next change retries the save.
        console.warn('Could not save favourites', error);
      }
    },
  });
}

// Called by Splash before the main tabs appear, so hearts and the
// Favourites tab are correct from the first frame.
export async function loadFavourites(dispatch: AppDispatch): Promise<void> {
  dispatch(hydrateFavourites(await favouritesStorage.load()));
}
