// Where a response came from, so screens can say "Saved data from 10:42".
export interface CacheMeta {
  fromCache: boolean;
  savedAt: number;
}

export const toCacheMeta = (meta: unknown): CacheMeta | undefined => {
  const m = meta as Partial<CacheMeta> | undefined;
  return m && typeof m.fromCache === 'boolean' && typeof m.savedAt === 'number'
    ? { fromCache: m.fromCache, savedAt: m.savedAt }
    : undefined;
};
