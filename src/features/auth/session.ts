import { tokenStorage } from '../../services/storage/tokenStorage';
import { userStorage } from '../../services/storage/userStorage';
import type { AppDispatch } from '../../store';
import { isNetworkError } from '../../utils/errors';
import { cricketApi } from '../cricket/cricketApi';
import { authApi } from './authApi';
import type { AuthUser, LoginResponse } from './auth.types';
import { clearSession, setSession } from './authSlice';

const pickUser = (r: AuthUser): AuthUser => ({
  id: r.id,
  username: r.username,
  email: r.email,
  firstName: r.firstName,
  lastName: r.lastName,
  gender: r.gender,
  image: r.image,
});

// Save tokens to SecureStore first, then show the app.
export async function startSession(dispatch: AppDispatch, response: LoginResponse) {
  const user = pickUser(response);
  await tokenStorage.save({
    accessToken: response.accessToken,
    refreshToken: response.refreshToken,
  });
  await userStorage.save(user);
  dispatch(setSession(user));
}

// Called once by Splash. Online: confirm the token with /auth/me.
// Offline: trust the stored token and open with the cached profile.
export async function restoreSession(dispatch: AppDispatch): Promise<void> {
  try {
    const tokens = await tokenStorage.load();
    if (!tokens) {
      dispatch(clearSession());
      return;
    }

    const request = dispatch(authApi.endpoints.getMe.initiate(undefined, { forceRefetch: true }));
    const result = await request;
    request.unsubscribe();

    if (result.data) {
      const user = pickUser(result.data);
      await userStorage.save(user);
      dispatch(setSession(user));
      return;
    }

    const cached = await userStorage.load();
    if (isNetworkError(result.error) && cached) {
      dispatch(setSession(cached));
      return;
    }

    await endSession(dispatch);
  } catch {
    // A storage failure must never leave the user stuck on Splash.
    dispatch(clearSession());
  }
}

// Favourites stay on the device: they are device data, not account data.
export async function endSession(dispatch: AppDispatch): Promise<void> {
  await Promise.allSettled([tokenStorage.clear(), userStorage.clear()]);
  dispatch(authApi.util.resetApiState());
  dispatch(cricketApi.util.resetApiState());
  dispatch(clearSession());
}
