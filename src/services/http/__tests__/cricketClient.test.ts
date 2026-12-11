import type { BaseQueryApi } from '@reduxjs/toolkit/query';
import countries from '../../../features/cricket/__fixtures__/countries.json';

const fetchMock = jest.fn();
const api = {
  signal: new AbortController().signal,
  dispatch: jest.fn(),
  getState: jest.fn(),
} as unknown as BaseQueryApi;

const json = (body: unknown) =>
  new Response(JSON.stringify(body), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });

function loadClient(key: string) {
  process.env.EXPO_PUBLIC_CRICKET_API_KEY = key;
  let mod: typeof import('../cricketClient') | undefined;
  jest.isolateModules(() => {
    // isolateModules needs require() to re-read the env var per test.
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    mod = require('../cricketClient');
  });
  return mod!.cricketBaseQuery;
}

describe('cricketBaseQuery', () => {
  beforeEach(() => {
    fetchMock.mockReset();
    globalThis.fetch = fetchMock as unknown as typeof fetch;
  });

  it('adds the key to the request and strips it from the response', async () => {
    fetchMock.mockResolvedValue(json({ ...countries, apikey: 'test-key' }));
    const query = loadClient('test-key');

    const result = await query({ url: '/countries', params: { offset: 0 } }, api, {});

    const request = fetchMock.mock.calls[0]?.[0] as Request;
    expect(request.url).toContain('apikey=test-key');
    expect(result.error).toBeUndefined();
    expect(JSON.stringify(result.data)).not.toContain('test-key');
    expect(result.data).toMatchObject({ status: 'success' });
  });

  it('turns a non-success status into an error', async () => {
    fetchMock.mockResolvedValue(json({ status: 'failure', data: [] }));
    const result = await loadClient('test-key')({ url: '/players' }, api, {});
    expect(result.error).toEqual({
      status: 'CUSTOM_ERROR',
      error: 'The cricket data service could not answer. Please try again.',
    });
  });

  it('explains when the daily quota is used up', async () => {
    fetchMock.mockResolvedValue(
      json({ status: 'failure', data: [], info: { hitsToday: 100, hitsLimit: 100 } }),
    );
    const result = await loadClient('test-key')({ url: '/players' }, api, {});
    expect(result.error).toMatchObject({
      error: 'Daily data limit reached. Please try again tomorrow.',
    });
  });

  it('does not call the network without a key', async () => {
    const result = await loadClient('')({ url: '/players' }, api, {});
    expect(fetchMock).not.toHaveBeenCalled();
    expect(result.error).toMatchObject({ status: 'CUSTOM_ERROR' });
  });
});
