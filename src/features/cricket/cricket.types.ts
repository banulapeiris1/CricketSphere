import type { CricketCategory } from '../../types/models';
import type { CacheMeta } from '../offline/cacheMeta';

// Raw types copy CricketData.org (CricAPI v1) responses exactly, as seen in the
// Day-1 spike (fixtures in __fixtures__/). App models below are what the UI uses.

export interface CricApiInfo {
  hitsToday: number;
  hitsUsed?: number;
  hitsLimit: number;
  credits: number;
  server: number;
  offsetRows?: number; // list endpoints only
  totalRows?: number; // list endpoints only
  queryTime: number;
}

export interface CricApiResponse<T> {
  status: 'success' | 'failure' | string;
  info?: CricApiInfo;
  data: T;
}

export interface RawCountry {
  id: string; // ISO 3166 alpha-2, lower case, e.g. "lk"
  name: string;
  genericFlag?: string; // SVG url
}

export interface RawPlayer {
  id: string;
  name: string;
  country?: string;
}

export interface RawPlayerStat {
  fn: 'batting' | 'bowling' | string;
  matchtype: string;
  stat: string;
  value: string;
}

export interface RawPlayerDetail extends RawPlayer {
  dateOfBirth?: string; // "1988-11-05T00:00:00"
  role?: string;
  battingStyle?: string;
  bowlingStyle?: string;
  placeOfBirth?: string;
  playerImg?: string; // a generic icon url when the API has no photo
  stats?: RawPlayerStat[];
}

export interface RawSeries {
  id: string;
  name: string;
  startDate: string; // "2027-10-02"
  endDate: string; // often only "Nov 21" (no year)
  odi: number;
  t20: number;
  test: number;
  squads: number;
  matches: number;
}

export interface RawTeamInfo {
  name: string;
  shortname?: string;
  img?: string;
}

export interface RawMatch {
  id: string;
  name: string;
  matchType: string;
  status: string;
  venue: string;
  date: string;
  dateTimeGMT: string;
  teams: string[];
  teamInfo?: RawTeamInfo[];
  matchStarted?: boolean;
  matchEnded?: boolean;
}

export interface RawSeriesInfo {
  // Note: lower-case startdate/enddate here, unlike the /series list.
  info: {
    id: string;
    name: string;
    startdate: string;
    enddate: string;
    odi: number;
    t20: number;
    test: number;
    squads: number;
    matches: number;
  };
  matchList?: RawMatch[];
}

// ---- App models ----

export type { CricketCategory };

export interface CricketItem {
  id: string;
  category: CricketCategory;
  title: string;
  subtitle: string;
  imageUrl?: string; // undefined -> Feather icon fallback
}

export interface ListPage {
  items: CricketItem[];
  totalRows: number;
  cache?: CacheMeta;
}

export interface PlayerDetail {
  id: string;
  name: string;
  country?: string;
  role?: string;
  battingStyle?: string;
  bowlingStyle?: string;
  born?: string;
  placeOfBirth?: string;
  imageUrl?: string;
  cache?: CacheMeta;
}

export interface MatchSummary {
  id: string;
  name: string;
  date: string;
  venue: string;
  status: string;
}

export interface CompetitionDetail {
  id: string;
  name: string;
  dates: string;
  formats: string;
  matchCount: number;
  matches: MatchSummary[];
  cache?: CacheMeta;
}

export interface TeamDetail {
  id: string;
  name: string;
  flagUrl?: string;
  competitions: CricketItem[];
  cache?: CacheMeta;
}
