import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export interface NetworkState {
  isOnline: boolean;
  lastChangedAt: number | null;
  // Set on a real offline -> online change; drives the "Back online" strip.
  reconnectedAt: number | null;
}

// Assume online until NetInfo reports; the cache fallback covers a wrong guess.
const initialState: NetworkState = { isOnline: true, lastChangedAt: null, reconnectedAt: null };

const networkSlice = createSlice({
  name: 'network',
  initialState,
  reducers: {
    setNetworkStatus: (state, action: PayloadAction<{ isOnline: boolean; at: number }>) => {
      const { isOnline, at } = action.payload;
      if (isOnline && !state.isOnline) state.reconnectedAt = at;
      state.isOnline = isOnline;
      state.lastChangedAt = at;
    },
  },
});

export const { setNetworkStatus } = networkSlice.actions;
export default networkSlice.reducer;
