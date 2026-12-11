import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import { STORAGE_KEYS } from '../../../constants/storageKeys';
import { tokenStorage } from '../../../services/storage/tokenStorage';
import type { store as appStore } from '../../../store';
import { configureStore } from '@reduxjs/toolkit';
import { rootReducer } from '../../../store/rootReducer';
import { authApi } from '../authApi';
import type { AuthUser } from '../auth.types';
import { endSession, restoreSession } from '../session';

const user: AuthUser = {
  id: 1,
  username: 'emilys',
  email: 'emily@example.com',
  firstName: 'Emily',
  lastName: 'Johnson',
  gender: 'female',
  image: '',
};

const makeStore = () =>
  configureStore({
    reducer: rootReducer,
    middleware: (d) => d().concat(authApi.middleware),
  }) as typeof appStore;

const fetchMock = jest.fn();

describe('session', () => {
  beforeEach(async () => {
    (SecureStore as unknown as { __reset: () => void }).__reset();
    await AsyncStorage.clear();
    fetchMock.mockReset();
    globalThis.fetch = fetchMock as unknown as typeof fetch;
  });

  it('signs out when there is no stored token', async () => {
    const store = makeStore();
    await restoreSession(store.dispatch);
    expect(store.getState().auth.status).toBe('signedOut');
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('opens with the cached profile when offline', async () => {
    await tokenStorage.save({ accessToken: 'a', refreshToken: 'r' });
    await AsyncStorage.setItem(STORAGE_KEYS.user, JSON.stringify(user));
    fetchMock.mockRejectedValue(new TypeError('Network request failed'));

    const store = makeStore();
    await restoreSession(store.dispatch);

    expect(store.getState().auth).toEqual({ status: 'signedIn', user });
  });

  it('clears tokens and profile on logout', async () => {
    await tokenStorage.save({ accessToken: 'a', refreshToken: 'r' });
    await AsyncStorage.setItem(STORAGE_KEYS.user, JSON.stringify(user));

    const store = makeStore();
    await endSession(store.dispatch);

    expect(await tokenStorage.load()).toBeNull();
    expect(await AsyncStorage.getItem(STORAGE_KEYS.user)).toBeNull();
    expect(store.getState().auth.status).toBe('signedOut');
  });
});
