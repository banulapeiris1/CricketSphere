import NetInfo, { type NetInfoState } from '@react-native-community/netinfo';
import { setupListeners } from '@reduxjs/toolkit/query';
import { setNetworkStatus } from '../../features/offline/networkSlice';

// Wait for the connection to settle before refreshing, so a flapping signal
// (trains, stadiums) causes one refresh instead of several (NFR-17).
export const RECONNECT_DELAY_MS = 1500;

// isInternetReachable is null while unknown: treat that as online if connected.
export const isOnlineFrom = (state: Pick<NetInfoState, 'isConnected' | 'isInternetReachable'>) =>
  Boolean(state.isConnected) && state.isInternetReachable !== false;

/**
 * React Native has no browser 'online' events, so RTK Query's
 * refetchOnReconnect is driven from NetInfo here. Only real changes are
 * dispatched, and onOnline fires once per offline -> online change.
 * Returns an unsubscribe function.
 */
export function startNetworkMonitor(dispatch: Parameters<typeof setupListeners>[0]) {
  return setupListeners(dispatch, (d, { onOnline, onOffline }) => {
    let lastOnline: boolean | null = null;
    let timer: ReturnType<typeof setTimeout> | null = null;

    const unsubscribe = NetInfo.addEventListener((state) => {
      const online = isOnlineFrom(state);
      if (online === lastOnline) return; // repeated event, nothing changed
      const wasOffline = lastOnline === false;
      lastOnline = online;
      d(setNetworkStatus({ isOnline: online, at: Date.now() }));

      if (timer) clearTimeout(timer);
      timer = null;
      if (!online) {
        d(onOffline());
      } else if (wasOffline) {
        timer = setTimeout(() => {
          timer = null;
          d(onOnline());
        }, RECONNECT_DELAY_MS);
      }
    });

    return () => {
      if (timer) clearTimeout(timer);
      unsubscribe();
    };
  });
}
