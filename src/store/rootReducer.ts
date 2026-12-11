import { combineReducers } from '@reduxjs/toolkit';
import { authApi } from '../features/auth/authApi';
import { cricketApi } from '../features/cricket/cricketApi';
import authReducer from '../features/auth/authSlice';
import favouritesReducer from '../features/favourites/favouritesSlice';
import networkReducer from '../features/offline/networkSlice';

export const rootReducer = combineReducers({
  auth: authReducer,
  favourites: favouritesReducer,
  network: networkReducer,
  [authApi.reducerPath]: authApi.reducer,
  [cricketApi.reducerPath]: cricketApi.reducer,
});
