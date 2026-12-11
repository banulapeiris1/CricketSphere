import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export interface NetworkState {
  isOnline: boolean;
  lastChangedAt: number | null;
}

const initialState: NetworkState = { isOnline: true, lastChangedAt: null };

const networkSlice = createSlice({
  name: 'network',
  initialState,
  reducers: {
    setNetworkStatus: (state, action: PayloadAction<{ isOnline: boolean; at: number }>) => {
      state.isOnline = action.payload.isOnline;
      state.lastChangedAt = action.payload.at;
    },
  },
});

export const { setNetworkStatus } = networkSlice.actions;
export default networkSlice.reducer;
