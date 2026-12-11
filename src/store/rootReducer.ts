import { combineReducers } from '@reduxjs/toolkit';
import { authApi } from '../features/auth/authApi';
import authReducer from '../features/auth/authSlice';
import favouritesReducer from '../features/favourites/favouritesSlice';
import networkReducer from '../features/offline/networkSlice';

// The cricketApi reducer is added in the cricket API stage.
export const rootReducer = combineReducers({
  auth: authReducer,
  favourites: favouritesReducer,
  network: networkReducer,
  [authApi.reducerPath]: authApi.reducer,
});
