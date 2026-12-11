import { formatDate, formatDateRange } from '../date';

describe('date formatting', () => {
  it('formats ISO dates and date-times', () => {
    expect(formatDate('2027-10-02')).toBe('2 Oct 2027');
    expect(formatDate('1988-11-05T00:00:00')).toBe('5 Nov 1988');
  });

  it('keeps non-ISO text from the API as it is', () => {
    expect(formatDate('Nov 21')).toBe('Nov 21');
    expect(formatDate(undefined)).toBe('');
  });

  it('joins a range and copes with a missing end', () => {
    expect(formatDateRange('2027-10-02', 'Nov 21')).toBe('2 Oct 2027 – Nov 21');
    expect(formatDateRange('2027-10-02', '')).toBe('2 Oct 2027');
  });
});
