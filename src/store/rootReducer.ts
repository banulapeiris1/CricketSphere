import { combineReducers } from '@reduxjs/toolkit';
import { authApi } from '../features/auth/authApi';
import { cricketApi } from '../features/cricket/cricketApi';
import authReducer from '../features/auth/authSlice';
import favouritesReducer from '../features/favourites/favouritesSlice';
import networkReducer from '../features/offline/networkSlice';
import settingsReducer from '../features/settings/settingsSlice';

export const rootReducer = combineReducers({
  auth: authReducer,
  favourites: favouritesReducer,
  network: networkReducer,
  settings: settingsReducer,
  [authApi.reducerPath]: authApi.reducer,
  [cricketApi.reducerPath]: cricketApi.reducer,
});
