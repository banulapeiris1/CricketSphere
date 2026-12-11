// Public demo API: no secret involved, so it is safe to keep in source.
export const DUMMYJSON_BASE_URL = 'https://dummyjson.com';
export const REQUEST_TIMEOUT_MS = 10_000;
export const TOKEN_LIFETIME_MINS = 60;

// Read from .env (see .env.example). Expo inlines EXPO_PUBLIC_ values at build
// time, so they must be read with static dot access. A key in a mobile app can
// be extracted; that is acceptable for this free coursework key.
export const CRICKET_API_BASE_URL =
  process.env.EXPO_PUBLIC_CRICKET_API_BASE_URL ?? 'https://api.cricapi.com/v1';
export const CRICKET_API_KEY = process.env.EXPO_PUBLIC_CRICKET_API_KEY ?? '';
export const CRICKET_PAGE_SIZE = 25;
