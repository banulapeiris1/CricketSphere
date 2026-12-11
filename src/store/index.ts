import { configureStore } from '@reduxjs/toolkit';
import { authApi } from '../features/auth/authApi';
import { cricketApi } from '../features/cricket/cricketApi';
import { startFavouritesListener } from '../features/favourites/favouritesListener';
import { startSettingsListener } from '../features/settings/settingsListener';
import { listenerMiddleware } from './listenerMiddleware';
import { rootReducer } from './rootReducer';

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefault) =>
    getDefault()
      .prepend(listenerMiddleware.middleware)
      .concat(authApi.middleware, cricketApi.middleware),
});

startFavouritesListener(listenerMiddleware);
startSettingsListener(listenerMiddleware);

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;
