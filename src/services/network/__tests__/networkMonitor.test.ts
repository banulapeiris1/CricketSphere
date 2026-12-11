import NetInfo, { type NetInfoState } from '@react-native-community/netinfo';
import { isOnlineFrom, RECONNECT_DELAY_MS, startNetworkMonitor } from '../networkMonitor';

jest.mock('@react-native-community/netinfo', () => ({
  __esModule: true,
  default: { addEventListener: jest.fn() },
}));
const addEventListener = NetInfo.addEventListener as unknown as jest.Mock;

const state = (isConnected: boolean | null, isInternetReachable: boolean | null) =>
  ({ isConnected, isInternetReachable }) as NetInfoState;

describe('isOnlineFrom (T5)', () => {
  it('treats unknown reachability as online when connected', () => {
    expect(isOnlineFrom(state(true, null))).toBe(true);
  });
  it('is offline when the internet is not reachable', () => {
    expect(isOnlineFrom(state(true, false))).toBe(false);
  });
  it('is offline when not connected', () => {
    expect(isOnlineFrom(state(false, null))).toBe(false);
  });
});

describe('startNetworkMonitor reconnect guard', () => {
  let emit: (s: NetInfoState) => void;
  const unsubscribe = jest.fn();
  const dispatch = jest.fn();
  const types = () => dispatch.mock.calls.map(([action]) => (action as { type: string }).type);

  beforeEach(() => {
    jest.useFakeTimers();
    dispatch.mockReset();
    addEventListener.mockImplementation((listener: (s: NetInfoState) => void) => {
      emit = listener;
      return unsubscribe;
    });
  });
  afterEach(() => jest.useRealTimers());

  it('refreshes exactly once after a flapping reconnect settles', () => {
    const stop = startNetworkMonitor(dispatch);
    emit(state(false, false)); // offline
    emit(state(true, true)); // back...
    emit(state(false, false)); // ...gone again
    emit(state(true, true)); // back for good
    emit(state(true, true)); // duplicate event

    expect(types()).not.toContain('__rtkq/online');
    jest.advanceTimersByTime(RECONNECT_DELAY_MS);
    expect(types().filter((t) => t === '__rtkq/online')).toHaveLength(1);

    stop();
    expect(unsubscribe).toHaveBeenCalled();
  });

  it('does not refresh on the first online event at start-up', () => {
    startNetworkMonitor(dispatch);
    emit(state(true, true));
    jest.advanceTimersByTime(RECONNECT_DELAY_MS * 2);
    expect(types()).not.toContain('__rtkq/online');
    expect(types()).toContain('network/setNetworkStatus');
  });
});
