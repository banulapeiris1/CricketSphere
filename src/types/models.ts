export type CricketCategory = 'team' | 'player' | 'competition';

export interface FavouriteItem {
  id: string;
  category: CricketCategory;
  title: string;
  subtitle: string;
  imageUrl?: string;
  savedAt: number; // epoch ms
}

export interface CacheEntry<T> {
  version: 1; // bump to ignore old shapes
  savedAt: number;
  data: T;
}
