import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { AuthUser } from './auth.types';

export type AuthStatus = 'restoring' | 'signedOut' | 'signedIn';

export interface AuthState {
  user: AuthUser | null;
  status: AuthStatus;
}

const initialState: AuthState = { user: null, status: 'restoring' };

// Tokens are never kept here: they live only in expo-secure-store.
const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setSession: (state, action: PayloadAction<AuthUser>) => {
      state.user = action.payload;
      state.status = 'signedIn';
    },
    clearSession: (state) => {
      state.user = null;
      state.status = 'signedOut';
    },
  },
});

export const { setSession, clearSession } = authSlice.actions;
export default authSlice.reducer;
