import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import { tokenStorage } from '../tokenStorage';

const tokens = { accessToken: 'access-1', refreshToken: 'refresh-1' };

describe('tokenStorage', () => {
  beforeEach(async () => {
    (SecureStore as unknown as { __reset: () => void }).__reset();
    await AsyncStorage.clear();
  });

  it('saves, loads and clears tokens in SecureStore', async () => {
    await tokenStorage.save(tokens);
    expect(await tokenStorage.load()).toEqual(tokens);
    await tokenStorage.clear();
    expect(await tokenStorage.load()).toBeNull();
  });

  it('never writes tokens to AsyncStorage', async () => {
    await tokenStorage.save(tokens);
    const keys = await AsyncStorage.getAllKeys();
    expect(keys).toHaveLength(0);
  });

  it('ignores a corrupted value', async () => {
    await SecureStore.setItemAsync('cs.auth.tokens', '{oops');
    expect(await tokenStorage.load()).toBeNull();
  });
});
