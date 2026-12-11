import countries from '../__fixtures__/countries.json';
import players from '../__fixtures__/players.json';
import playerInfo from '../__fixtures__/players_info.json';
import playerInfoMinimal from '../__fixtures__/players_info_minimal.json';
import series from '../__fixtures__/series.json';
import seriesInfo from '../__fixtures__/series_info.json';
import type {
  CricApiResponse,
  RawCountry,
  RawPlayer,
  RawPlayerDetail,
  RawSeries,
  RawSeriesInfo,
} from '../cricket.types';
import {
  describeFormats,
  mapCountry,
  mapPlayer,
  mapPlayerDetail,
  mapSeries,
  mapSeriesInfo,
  toListPage,
  playerToItem,
  competitionToItem,
  teamToItem,
} from '../mappers';

describe('cricket mappers (real API fixtures)', () => {
  it('maps a countries page to team cards with the total row count', () => {
    const page = toListPage(countries as CricApiResponse<RawCountry[]>, mapCountry);
    expect(page.totalRows).toBe(249);
    expect(page.items[0]).toEqual({
      id: 'zw',
      category: 'team',
      title: 'Zimbabwe',
      subtitle: 'Country code ZW',
      imageUrl: 'https://cdorg.b-cdn.net/flags/generic/ZW.svg',
    });
  });

  it('maps players and falls back when the country is missing', () => {
    const page = toListPage(players as CricApiResponse<RawPlayer[]>, mapPlayer);
    expect(page.items[0]?.subtitle).toBe('Indonesia');
    expect(mapPlayer({ id: 'x', name: 'No Country' }).subtitle).toBe('Country not listed');
  });

  it('describes a series with formats, match count and start date', () => {
    const item = toListPage(series as CricApiResponse<RawSeries[]>, mapSeries).items[0];
    expect(item?.title).toBe("ICC Men's Cricket World Cup 2027");
    expect(item?.subtitle).toBe('ODI · 57 matches · 2 Oct 2027');
  });

  it('maps a full player profile', () => {
    const p = mapPlayerDetail(playerInfo as CricApiResponse<RawPlayerDetail>);
    expect(p).toMatchObject({
      name: 'Virat Kohli',
      role: 'Batsman',
      battingStyle: 'Right Handed Bat',
      born: '5 Nov 1988',
      country: 'India',
    });
    expect(p.imageUrl).toMatch(/\/img\/players\/.+\.jpg$/);
  });

  it('does not crash on a sparse player and drops the generic placeholder image', () => {
    const p = mapPlayerDetail(playerInfoMinimal as CricApiResponse<RawPlayerDetail>);
    expect(p.name).toBe('Constance Worle');
    expect(p.role).toBeUndefined();
    expect(p.born).toBeUndefined();
    expect(p.imageUrl).toBeUndefined();
  });

  it('maps series info, including its lower-case date fields', () => {
    const c = mapSeriesInfo(seriesInfo as CricApiResponse<RawSeriesInfo>);
    expect(c.dates).toBe('2 Oct 2027 – Nov 21');
    expect(c.formats).toBe('ODI');
    expect(c.matches).toHaveLength(3);
    expect(c.matches[0]?.date).toBe('8 Oct 2027');
  });

  it('handles an empty or missing data array', () => {
    const page = toListPage({ status: 'success', data: null } as CricApiResponse<null>, mapPlayer);
    expect(page).toEqual({ items: [], totalRows: 0 });
    expect(describeFormats({ test: 0, odi: 0, t20: 0 })).toBe('Format to be confirmed');
  });
});

describe('details to favourite snapshot', () => {
  it('builds a card snapshot from each details model', () => {
    const player = mapPlayerDetail(playerInfo as CricApiResponse<RawPlayerDetail>);
    expect(playerToItem(player)).toMatchObject({
      category: 'player',
      title: 'Virat Kohli',
      subtitle: 'Batsman · India',
    });

    const competition = mapSeriesInfo(seriesInfo as CricApiResponse<RawSeriesInfo>);
    expect(competitionToItem(competition).subtitle).toBe('ODI · 57 matches · 2 Oct 2027 – Nov 21');

    expect(teamToItem({ id: 'lk', name: 'Sri Lanka', competitions: [] })).toEqual({
      id: 'lk',
      category: 'team',
      title: 'Sri Lanka',
      subtitle: 'Country code LK',
      imageUrl: undefined,
    });
  });
});
