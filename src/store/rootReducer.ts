import { combineReducers } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import favouritesReducer from '../features/favourites/favouritesSlice';
import networkReducer from '../features/offline/networkSlice';

// RTK Query reducers (authApi, cricketApi) are added here in later stages.
export const rootReducer = combineReducers({
  auth: authReducer,
  favourites: favouritesReducer,
  network: networkReducer,
});
