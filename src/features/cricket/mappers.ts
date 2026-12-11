import { formatDate, formatDateRange } from '../../utils/date';
import type {
  CompetitionDetail,
  CricApiResponse,
  CricketItem,
  ListPage,
  PlayerDetail,
  RawCountry,
  RawPlayer,
  RawPlayerDetail,
  RawSeries,
  RawSeriesInfo,
  TeamDetail,
} from './cricket.types';

// The API returns this generic icon when it has no real photo of a player.
const GENERIC_PLAYER_IMG = /\/img\/icon\d*\.png$/;

const clean = (value: string | undefined | null): string | undefined => {
  const v = value?.trim();
  return v ? v : undefined;
};

export function describeFormats(counts: { test: number; odi: number; t20: number }): string {
  const parts = [
    counts.test > 0 ? 'Test' : null,
    counts.odi > 0 ? 'ODI' : null,
    counts.t20 > 0 ? 'T20' : null,
  ].filter((p): p is string => p !== null);
  return parts.length ? parts.join(', ') : 'Format to be confirmed';
}

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 'es'}`;

export const mapCountry = (raw: RawCountry): CricketItem => ({
  id: raw.id,
  category: 'team',
  title: raw.name,
  subtitle: `Country code ${raw.id.toUpperCase()}`,
  imageUrl: clean(raw.genericFlag),
});

export const mapPlayer = (raw: RawPlayer): CricketItem => ({
  id: raw.id,
  category: 'player',
  title: raw.name,
  subtitle: clean(raw.country) ?? 'Country not listed',
});

export const mapSeries = (raw: RawSeries): CricketItem => ({
  id: raw.id,
  category: 'competition',
  title: raw.name,
  subtitle: [describeFormats(raw), plural(raw.matches, 'match'), formatDate(raw.startDate)]
    .filter(Boolean)
    .join(' · '),
});

export function toListPage<T>(
  response: CricApiResponse<T[] | null | undefined>,
  map: (raw: T) => CricketItem,
): ListPage {
  const rows = Array.isArray(response.data) ? response.data : [];
  return {
    items: rows.map(map),
    totalRows: response.info?.totalRows ?? rows.length,
  };
}

export function mapPlayerDetail(response: CricApiResponse<RawPlayerDetail>): PlayerDetail {
  const p = response.data;
  const img = clean(p.playerImg);
  return {
    id: p.id,
    name: p.name,
    country: clean(p.country),
    role: clean(p.role),
    battingStyle: clean(p.battingStyle),
    bowlingStyle: clean(p.bowlingStyle),
    born: clean(formatDate(p.dateOfBirth)),
    placeOfBirth: clean(p.placeOfBirth),
    imageUrl: img && !GENERIC_PLAYER_IMG.test(img) ? img : undefined,
  };
}

export function mapSeriesInfo(response: CricApiResponse<RawSeriesInfo>): CompetitionDetail {
  const { info, matchList } = response.data;
  return {
    id: info.id,
    name: info.name,
    dates: formatDateRange(info.startdate, info.enddate),
    formats: describeFormats(info),
    matchCount: info.matches,
    matches: (matchList ?? []).map((m) => ({
      id: m.id,
      name: m.name,
      date: formatDate(m.date),
      venue: m.venue,
      status: m.status,
    })),
  };
}

// Details -> card snapshot, used when a details screen saves a favourite.
export const playerToItem = (p: PlayerDetail): CricketItem => ({
  id: p.id,
  category: 'player',
  title: p.name,
  subtitle: [p.role, p.country].filter(Boolean).join(' · ') || 'Country not listed',
  imageUrl: p.imageUrl,
});

export const competitionToItem = (c: CompetitionDetail): CricketItem => ({
  id: c.id,
  category: 'competition',
  title: c.name,
  subtitle: [c.formats, plural(c.matchCount, 'match'), c.dates].filter(Boolean).join(' · '),
});

export const teamToItem = (t: TeamDetail): CricketItem => ({
  id: t.id,
  category: 'team',
  title: t.name,
  subtitle: `Country code ${t.id.toUpperCase()}`,
  imageUrl: t.flagUrl,
});
