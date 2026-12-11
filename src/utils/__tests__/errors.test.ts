import { getErrorMessage, isNetworkError } from '../errors';

describe('getErrorMessage', () => {
  it.each([
    [{ status: 'FETCH_ERROR', error: 'x' }, 'No internet connection.'],
    [{ status: 'TIMEOUT_ERROR', error: 'x' }, 'The server took too long. Please try again.'],
    [{ status: 'CUSTOM_ERROR', error: 'Daily limit' }, 'Daily limit'],
    [{ status: 400, data: {} }, 'Invalid username or password.'],
    [{ status: 401, data: {} }, 'Invalid username or password.'],
    [{ status: 503, data: {} }, 'Server error. Please try later.'],
    [{ status: 404, data: { message: 'User not found' } }, 'User not found'],
    [undefined, 'Something went wrong.'],
    [{ message: 'boom' }, 'Something went wrong.'],
  ])('maps %j', (error, expected) => {
    expect(getErrorMessage(error)).toBe(expected);
  });
});

describe('isNetworkError', () => {
  it('is true only for connection and timeout failures', () => {
    expect(isNetworkError({ status: 'FETCH_ERROR', error: 'x' })).toBe(true);
    expect(isNetworkError({ status: 'TIMEOUT_ERROR', error: 'x' })).toBe(true);
    expect(isNetworkError({ status: 401, data: {} })).toBe(false);
  });
});
