import { createApi, type FetchBaseQueryError } from '@reduxjs/toolkit/query/react';
import { cacheStorage, makeCacheKey } from '../../services/storage/cacheStorage';
import { cacheFallbackBaseQuery } from '../offline/cacheFallbackBaseQuery';
import { toCacheMeta } from '../offline/cacheMeta';
import type { RootState } from '../../store';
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
import {
  mapCountry,
  mapPlayer,
  mapPlayerDetail,
  mapSeries,
  mapSeriesInfo,
  toListPage,
} from './mappers';

// Offsets step by the number of rows the API actually returned (25 today).
const pageOptions = {
  initialPageParam: 0,
  getNextPageParam: (lastPage: ListPage, _all: ListPage[], lastOffset: number) => {
    const next = lastOffset + lastPage.items.length;
    return lastPage.items.length > 0 && next < lastPage.totalRows ? next : undefined;
  },
  // Pull-to-refresh reloads only the first page, to protect the 100 hits/day quota.
  refetchCachedPages: false,
};

const MAX_TEAM_PAGES = 12; // 249 countries / 25 per page

export const cricketApi = createApi({
  reducerPath: 'cricketApi',
  baseQuery: cacheFallbackBaseQuery,
  keepUnusedDataFor: 300, // 5 minutes in memory (NFR-03)
  // Fired once per real offline -> online change by networkMonitor.
  refetchOnReconnect: true,
  endpoints: (build) => ({
    getTeams: build.infiniteQuery<ListPage, void, number>({
      infiniteQueryOptions: pageOptions,
      query: ({ pageParam }) => ({ url: '/countries', params: { offset: pageParam } }),
      transformResponse: (r: CricApiResponse<RawCountry[]>, meta) => ({
        ...toListPage(r, mapCountry),
        cache: toCacheMeta(meta),
      }),
    }),
    getPlayers: build.infiniteQuery<ListPage, void, number>({
      infiniteQueryOptions: pageOptions,
      query: ({ pageParam }) => ({ url: '/players', params: { offset: pageParam } }),
      transformResponse: (r: CricApiResponse<RawPlayer[]>, meta) => ({
        ...toListPage(r, mapPlayer),
        cache: toCacheMeta(meta),
      }),
    }),
    getCompetitions: build.infiniteQuery<ListPage, void, number>({
      infiniteQueryOptions: pageOptions,
      query: ({ pageParam }) => ({ url: '/series', params: { offset: pageParam } }),
      transformResponse: (r: CricApiResponse<RawSeries[]>, meta) => ({
        ...toListPage(r, mapSeries),
        cache: toCacheMeta(meta),
      }),
    }),

    getPlayerById: build.query<PlayerDetail, string>({
      query: (id) => ({ url: '/players_info', params: { id } }),
      transformResponse: (r: CricApiResponse<RawPlayerDetail>, meta) => ({
        ...mapPlayerDetail(r),
        cache: toCacheMeta(meta),
      }),
    }),
    getCompetitionById: build.query<CompetitionDetail, string>({
      query: (id) => ({ url: '/series_info', params: { id } }),
      transformResponse: (r: CricApiResponse<RawSeriesInfo>, meta) => ({
        ...mapSeriesInfo(r),
        cache: toCacheMeta(meta),
      }),
    }),

    // CricketData has no single-country endpoint, so the team is found in the
    // Teams pages already in memory (no API hit when opened from Home), or by
    // paging /countries. Its competitions come from /series?search=<name>.
    // The finished TeamDetail is saved as one offline copy, because it is
    // assembled from several calls.
    getTeamById: build.query<TeamDetail, string>({
      async queryFn(id, api, _extra, baseQuery) {
        const key = makeCacheKey('getTeamById', id);
        const fromDisk = async () => {
          const hit = await cacheStorage.read<TeamDetail>(key);
          return hit
            ? { data: { ...hit.data, cache: { fromCache: true, savedAt: hit.savedAt } } }
            : null;
        };

        let team = findLoadedTeam(api.getState(), id);
        for (let page = 0, offset = 0; !team && page < MAX_TEAM_PAGES; page++) {
          const res = await baseQuery({ url: '/countries', params: { offset } });
          if (res.error) return (await fromDisk()) ?? { error: res.error as FetchBaseQueryError };
          const list = toListPage(res.data as CricApiResponse<RawCountry[]>, mapCountry);
          team = list.items.find((t) => t.id === id);
          offset += list.items.length;
          if (list.items.length === 0 || offset >= list.totalRows) break;
        }
        if (!team) {
          return (
            (await fromDisk()) ?? {
              error: { status: 404, data: { message: 'This team could not be found.' } },
            }
          );
        }

        const series = await baseQuery({
          url: '/series',
          params: { offset: 0, search: team.title },
        });
        if (series.error)
          return (await fromDisk()) ?? { error: series.error as FetchBaseQueryError };
        const competitions = toListPage(
          series.data as CricApiResponse<RawSeries[]>,
          mapSeries,
        ).items;

        const savedAt = Date.now();
        const detail: TeamDetail = {
          id: team.id,
          name: team.title,
          flagUrl: team.imageUrl,
          competitions,
        };
        await cacheStorage.write(key, detail, savedAt);
        return { data: { ...detail, cache: { fromCache: false, savedAt } } };
      },
    }),
  }),
});

function findLoadedTeam(state: unknown, id: string): CricketItem | undefined {
  const pages = cricketApi.endpoints.getTeams.select(undefined)(state as RootState).data?.pages;
  return pages?.flatMap((p) => p.items).find((t) => t.id === id);
}

export const {
  useGetTeamsInfiniteQuery,
  useGetPlayersInfiniteQuery,
  useGetCompetitionsInfiniteQuery,
  useGetPlayerByIdQuery,
  useGetCompetitionByIdQuery,
  useGetTeamByIdQuery,
} = cricketApi;
