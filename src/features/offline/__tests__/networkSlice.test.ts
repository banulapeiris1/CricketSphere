import reducer, { setNetworkStatus } from '../networkSlice';

describe('networkSlice', () => {
  it('starts online with no change recorded', () => {
    expect(reducer(undefined, { type: 'init' })).toEqual({ isOnline: true, lastChangedAt: null });
  });

  it('stores the latest status', () => {
    const state = reducer(undefined, setNetworkStatus({ isOnline: false, at: 5 }));
    expect(state).toEqual({ isOnline: false, lastChangedAt: 5 });
  });
});
