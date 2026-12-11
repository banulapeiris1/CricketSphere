import { configureStore } from '@reduxjs/toolkit';
import { render, screen } from '@testing-library/react-native';
import { Provider } from 'react-redux';
import { setNetworkStatus } from '../../features/offline/networkSlice';
import { rootReducer } from '../../store/rootReducer';
import { OfflineBanner } from '../OfflineBanner';

async function renderWith(isOnline: boolean) {
  const store = configureStore({ reducer: rootReducer });
  store.dispatch(setNetworkStatus({ isOnline, at: 1 }));
  await render(
    <Provider store={store}>
      <OfflineBanner />
    </Provider>,
  );
}

describe('OfflineBanner (T7)', () => {
  it('shows the offline message when offline', async () => {
    await renderWith(false);
    expect(screen.getByTestId('offline-banner')).toBeOnTheScreen();
    expect(screen.getByText('You’re offline – showing saved data')).toBeOnTheScreen();
  });

  it('is hidden when online', async () => {
    await renderWith(true);
    expect(screen.queryByTestId('offline-banner')).toBeNull();
  });
});
