import { configureStore } from '@reduxjs/toolkit';
import { fireEvent, render, screen } from '@testing-library/react-native';
import { Provider } from 'react-redux';
import type { CricketItem } from '../../features/cricket/cricket.types';
import { rootReducer } from '../../store/rootReducer';
import { FavouriteButton } from '../FavouriteButton';

const item: CricketItem = {
  id: 'lk',
  category: 'team',
  title: 'Sri Lanka',
  subtitle: 'Country code LK',
};

async function renderButton() {
  const store = configureStore({ reducer: rootReducer });
  await render(
    <Provider store={store}>
      <FavouriteButton item={item} />
    </Provider>,
  );
  return store;
}

describe('FavouriteButton', () => {
  it('adds the item, then removes it, updating its label and state', async () => {
    const store = await renderButton();

    const add = screen.getByRole('button', { name: 'Add Sri Lanka to favourites' });
    expect(add).not.toBeSelected();

    await fireEvent.press(add);
    expect(store.getState().favourites.items['team:lk']).toMatchObject({ title: 'Sri Lanka' });
    const remove = screen.getByRole('button', { name: 'Remove Sri Lanka from favourites' });
    expect(remove).toBeSelected();

    await fireEvent.press(remove);
    expect(store.getState().favourites.items).toEqual({});
  });
});
