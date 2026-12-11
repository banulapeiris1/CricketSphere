import reducer, { setNetworkStatus } from '../networkSlice';

describe('networkSlice', () => {
  it('starts online with no change recorded', () => {
    expect(reducer(undefined, { type: 'init' })).toEqual({
      isOnline: true,
      lastChangedAt: null,
      reconnectedAt: null,
    });
  });

  it('stores the latest status', () => {
    const state = reducer(undefined, setNetworkStatus({ isOnline: false, at: 5 }));
    expect(state).toMatchObject({ isOnline: false, lastChangedAt: 5, reconnectedAt: null });
  });

  it('records the time of an offline -> online change only', () => {
    let state = reducer(undefined, setNetworkStatus({ isOnline: true, at: 1 }));
    expect(state.reconnectedAt).toBeNull(); // online -> online is not a reconnect
    state = reducer(state, setNetworkStatus({ isOnline: false, at: 2 }));
    state = reducer(state, setNetworkStatus({ isOnline: true, at: 3 }));
    expect(state.reconnectedAt).toBe(3);
  });
});
