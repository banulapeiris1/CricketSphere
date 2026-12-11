# CricketSphere – IN3210 Assignment 2 – 234154L

**Discover international cricket teams, players and competitions – even with no signal.**

CricketSphere is a cross-platform (Android and iOS) React Native app for cricket fans. You sign in, browse teams, players and competitions from a public cricket API, open any item's details, and save favourites. It is built **offline-first**: the last data you saw and all of your favourites stay available with no internet connection, and the app refreshes by itself when the connection comes back.

|                                 |                                                       |
| ------------------------------- | ----------------------------------------------------- |
| Domain (last digit **4**)       | Sports                                                |
| Twist (second-last digit **5**) | Offline-first                                         |
| Framework                       | Expo SDK 58 (React Native 0.88) + TypeScript (strict) |
| Demo video                      | _add link here_                                       |

---

## Contents

1. [Features](#features)
2. [Screenshots](#screenshots)
3. [Tech stack](#tech-stack)
4. [Getting started](#getting-started)
5. [Authentication](#authentication)
6. [API](#api)
7. [Architecture](#architecture)
8. [Navigation](#navigation)
9. [State management](#state-management)
10. [Offline-first (twist)](#offline-first-twist)
11. [Local storage](#local-storage)
12. [Testing](#testing)
13. [Folder structure](#folder-structure)
14. [Key decisions](#key-decisions)
15. [Known limitations](#known-limitations)

---

## Features

**Core**

- Registration (simulated) and login with Zod validation, clear field errors and server error messages.
- Auth tokens stored only in the secure store (iOS Keychain / Android Keystore); session restored on start; logout clears the session.
- Bottom tabs (Home, Favourites, Profile) with a separate auth flow and typed Home → Details stacks.
- Home: Teams / Players / Competitions tabs, cards with flag or icon, title and description; loading skeleton, error + Retry, empty state, pull-to-refresh and infinite scroll.
- Details screens for teams, players and competitions. Each receives only an `id` and loads its own data.
- Favourites: heart on every card and every details screen, a Favourites tab grouped by category, saved across restarts.
- Theme tokens, Feather icons only, 48 dp touch targets, 1 column on phones and 2 on tablets, safe areas.

**Twist – offline-first**

- Offline banner ("You're offline – showing saved data") on every main screen.
- Last loaded list for each category and every opened details screen saved on the device.
- All favourites work offline.
- One automatic refresh when the connection returns ("Back online – updating…").
- "Last updated" time, and friendly states when nothing is saved yet.

**Bonus:** component tests with React Native Testing Library (`FavouriteButton`, `OfflineBanner`) in addition to the unit tests.

## Screenshots

| Login                                | Home                               | Details                                  |
| ------------------------------------ | ---------------------------------- | ---------------------------------------- |
| ![Login](docs/screenshots/login.png) | ![Home](docs/screenshots/home.png) | ![Details](docs/screenshots/details.png) |

| Favourites                                     | Offline (twist)                                 | Profile                                  |
| ---------------------------------------------- | ----------------------------------------------- | ---------------------------------------- |
| ![Favourites](docs/screenshots/favourites.png) | ![Offline banner](docs/screenshots/offline.png) | ![Profile](docs/screenshots/profile.png) |

## Tech stack

| Area                  | Library                                              | Version                   |
| --------------------- | ---------------------------------------------------- | ------------------------- |
| Framework             | Expo SDK / React Native / React                      | 58.1.2 / 0.88.2 / 19.3.0  |
| Language              | TypeScript (strict, `noUncheckedIndexedAccess`)      | 6.0.3                     |
| Navigation            | @react-navigation/native, native-stack, bottom-tabs  | 7.5.3 / 7.21.2 / 7.22.1   |
| State + data fetching | @reduxjs/toolkit (incl. RTK Query), react-redux      | 2.16.0 / 9.3.1            |
| Forms + validation    | react-hook-form, zod, @hookform/resolvers            | 7.93.0 / 4.6.7 / 7.0.13   |
| Secure token storage  | expo-secure-store                                    | 58.0.4                    |
| Local storage         | @react-native-async-storage/async-storage            | 2.2.0                     |
| Connectivity          | @react-native-community/netinfo                      | 12.0.1                    |
| Icons / images        | @expo/vector-icons (Feather), expo-image             | 15.1.1 / 58.0.19          |
| Layout                | react-native-safe-area-context, react-native-screens | 5.11.1 / 4.31.0           |
| Testing               | jest, jest-expo, @testing-library/react-native       | 30.5.2 / 58.0.16 / 14.1.1 |
| Lint / format         | eslint (eslint-config-expo), prettier                | 9.39.5 / 3.10.2           |

All native libraries are included in Expo Go, so no custom development build is needed.

## Getting started

**Requirements:** Node.js 22 LTS, npm, and the **Expo Go** app on a phone (or an Android emulator / iOS simulator).

```bash
git clone https://github.com/banulapeiris1/CricketSphere.git
cd CricketSphere
npm install
```

**Environment.** Copy `.env.example` to `.env` and add a free CricketData.org key (sign up at <https://cricketdata.org>; the key is on the dashboard):

```bash
EXPO_PUBLIC_CRICKET_API_BASE_URL=https://api.cricapi.com/v1
EXPO_PUBLIC_CRICKET_API_KEY=your-key-here
```

`.env` is git-ignored; only `.env.example` is committed.

**Run:**

```bash
npx expo start          # scan the QR code with Expo Go
npm test                # Jest
npm run lint            # ESLint (expo lint)
npm run typecheck       # tsc --noEmit
```

## Authentication

Authentication uses [DummyJSON](https://dummyjson.com/docs/auth).

- **Demo account:** username `emilys`, password `emilyspass` (a public DummyJSON test user).
- **Login:** `POST /auth/login` returns the user plus an access and refresh token.
- **Registration is simulated:** `POST /users/add` validates and "creates" the user and returns a new id, but DummyJSON does **not** save it. After registering, the app shows "Account created" and returns to Login with the username filled in, but that new account cannot actually log in. Use the demo account above.
- **Tokens** are saved only with `expo-secure-store` (`src/services/storage/tokenStorage.ts`), which uses the iOS Keychain and Android Keystore-backed encryption. They never go to AsyncStorage, Redux or logs.
- **Session restore:** on start, Splash reads the token. Online, it confirms it with `GET /auth/me`; offline, it opens with the cached profile (no tokens in that cache).
- **Expired token:** on a 401 the app calls `POST /auth/refresh` once, saves the new tokens and retries; if that fails, it logs out.
- **Logout** clears the secure store, the cached profile and the API caches. Favourites stay on the device.

## API

**Provider:** [CricketData.org (CricAPI v1)](https://cricketdata.org) – base URL `https://api.cricapi.com/v1`.

**Why not TheSportsDB (the brief's suggestion)?** The brief allows another free API in the same domain. CricketData is cricket-specific: it has list endpoints for countries, players (20,000+) and series, plus detailed player profiles (role, batting and bowling style, birth details, photo) and full series fixtures, on a permanent free plan. That fits a cricket discovery app better than a general multi-sport database.

| Endpoint                    | Used for                                    |
| --------------------------- | ------------------------------------------- |
| `GET /countries?offset=`    | Teams list (25 per page)                    |
| `GET /players?offset=`      | Players list                                |
| `GET /series?offset=`       | Competitions list                           |
| `GET /players_info?id=`     | Player details                              |
| `GET /series_info?id=`      | Competition details and fixtures            |
| `GET /series?search=<team>` | Competitions a team plays in (Team details) |

**Free plan:** 100 requests per day. RTK Query de-duplicates requests and keeps data in memory for 5 minutes, pull-to-refresh reloads only the first page, and the offline cache serves repeat visits – all of which protect the quota.

**Day-1 API spike.** Before writing UI code I called every endpoint and saved trimmed real responses in `src/features/cricket/__fixtures__/` (API key removed). Types in `cricket.types.ts` were written from those responses, and the mapper tests run against them. The spike found things the docs did not say:

- responses echo the API key back, so the adapter removes it before anything is stored;
- `series_info` uses lower-case `startdate` / `enddate`, and end dates can be just `"Nov 21"`;
- country flags are SVG, which React Native's `Image` cannot draw, so the app uses `expo-image`;
- countries cannot be searched and there is no single-country endpoint, so Team details reuses the loaded list.

## Architecture

Screens never call `fetch`. They use hooks, which use RTK Query or Redux slices, which use services. API, state and UI live in separate files.

```mermaid
flowchart TD
  subgraph UI[UI layer]
    S[Screens] --> C[Reusable components]
    S --> H[Hooks]
  end
  subgraph STATE[State layer – Redux Toolkit]
    H --> AS[authSlice]
    H --> FS[favouritesSlice]
    H --> NS[networkSlice]
    H --> API[RTK Query: authApi + cricketApi]
  end
  subgraph SERVICES[Service layer]
    API --> CF[cacheFallbackBaseQuery]
    CF --> CC[cricketClient adapter]
    CF --> CS[cacheStorage – AsyncStorage]
    API --> DJ[dummyJsonClient]
    AS --> TS[tokenStorage – SecureStore]
    FS --> FST[favouritesStorage – AsyncStorage]
    NS --> NM[networkMonitor – NetInfo]
  end
  CC --> EXT1[(CricketData.org)]
  DJ --> EXT2[(DummyJSON)]
```

- `cricketClient.ts` is the **only** file that knows CricketData's format (API key, `status` field). Changing provider means changing one adapter and the mappers.
- `mappers.ts` turns raw JSON into app models (`CricketItem`, `PlayerDetail`, …), so the UI never sees raw API fields.

## Navigation

```mermaid
flowchart TD
  Root{RootNavigator} -->|restoring| Splash
  Root -->|signedOut| AuthStack
  Root -->|signedIn| MainTabs
  AuthStack --> Login --> Register
  MainTabs --> HomeTab --> HomeStack
  MainTabs --> FavouritesTab --> FavouritesStack
  MainTabs --> ProfileTab --> Profile
  HomeStack --> Home --> TeamDetails & PlayerDetails & CompetitionDetails
  FavouritesStack --> Favourites --> TeamDetails2[TeamDetails] & PlayerDetails2[PlayerDetails] & CompetitionDetails2[CompetitionDetails]
```

- The root switches on `auth.status`, so after logout the app screens are unmounted and the back button cannot return to them.
- All param lists are typed in `src/navigation/types.ts`. Details routes take only `{ id: string }`.

## State management

**Choice: Redux Toolkit + RTK Query.**

| State                           | Where                    | Persisted                                              |
| ------------------------------- | ------------------------ | ------------------------------------------------------ |
| Logged-in user, auth status     | `authSlice`              | Profile only, in AsyncStorage `@cs/user` (no tokens)   |
| Access / refresh tokens         | not in Redux             | `expo-secure-store` only                               |
| Favourites                      | `favouritesSlice`        | AsyncStorage `@cs/favourites/v1`                       |
| Online / offline                | `networkSlice`           | No                                                     |
| Cricket lists and details       | `cricketApi` (RTK Query) | Last success per request in AsyncStorage `@cs/cache/…` |
| Login / register / current user | `authApi` (RTK Query)    | No                                                     |

RTK Query gives `isLoading`, `isFetching`, `isError` and `refetch` for every request, which covers the loading, error and retry states with little code. It removes duplicate requests (important with 100 requests a day), has built-in infinite queries for paging, and `refetchOnReconnect` for the twist. Favourites are saved by a listener middleware after every change, so Redux stays the single source of truth.

## Offline-first (twist)

The app shows saved data first and treats the network as a way to update it.

```mermaid
sequenceDiagram
  participant UI as HomeScreen
  participant RQ as RTK Query
  participant BQ as cacheFallbackBaseQuery
  participant API as CricketData
  participant DISK as AsyncStorage
  UI->>RQ: useGetPlayersInfiniteQuery()
  RQ->>BQ: request page 1
  alt online
    BQ->>API: GET /players?offset=0
    API-->>BQ: 200 JSON
    BQ->>DISK: save copy (savedAt)
    BQ-->>RQ: data (fromCache=false)
  else offline or request failed
    BQ->>DISK: read saved copy
    DISK-->>BQ: saved data
    BQ-->>RQ: data (fromCache=true, savedAt)
  end
  RQ-->>UI: list + banner + "Last updated"
```

| Situation                               | What you see                                                              | What the code does                                                                    |
| --------------------------------------- | ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| Online                                  | List, "Updated 10:42"                                                     | Response saved to AsyncStorage (first page of each list, every opened details screen) |
| Connection lost                         | Amber banner; list stays; "Saved data from 10:42"                         | Requests go straight to the saved copy without trying the network                     |
| API fails while online (timeout, quota) | Saved data, no error screen                                               | Fallback prefers the saved copy over an error                                         |
| Offline, nothing saved yet              | "Connect once to load cricket data" / "Not available offline yet" + Retry | No crash and no confusing error                                                       |
| Favourites offline                      | Work fully                                                                | Read from Redux snapshots, no network needed                                          |
| Connection returns                      | Green "Back online – updating…" for 2 s; list refreshes once              | `networkMonitor` sees offline → online, waits 1.5 s, dispatches one `onOnline()`      |
| App starts offline                      | Profile and saved lists open with the banner                              | Session restore and lists both fall back to saved data                                |

Key files: `src/services/network/networkMonitor.ts`, `src/features/offline/cacheFallbackBaseQuery.ts`, `src/services/storage/cacheStorage.ts`, `src/components/OfflineBanner.tsx`.

**Sync:** favourites are local only, so there is nothing to upload and no conflict handling is needed.

## Local storage

| Data                     | Storage                                 | Key                           |
| ------------------------ | --------------------------------------- | ----------------------------- |
| Access + refresh tokens  | expo-secure-store (Keychain / Keystore) | `cs.auth.tokens`              |
| User profile (no tokens) | AsyncStorage                            | `@cs/user`                    |
| Favourites               | AsyncStorage                            | `@cs/favourites/v1`           |
| Saved API responses      | AsyncStorage                            | `@cs/cache/<endpoint>:<args>` |

Every stored value is versioned; corrupt or old data is ignored instead of crashing the app.

## Testing

```bash
npm test
```

| Area                    | What is tested                                                                       |
| ----------------------- | ------------------------------------------------------------------------------------ |
| Auth validation (T1)    | Zod rules and messages: short username/password, invalid email, mismatched passwords |
| Favourites reducer (T2) | Toggle adds then removes; hydrate replaces state                                     |
| API mappers (T3)        | Real fixtures → app models, sparse player, generic image dropped, series dates       |
| Offline cache (T4)      | Round trip with `savedAt`, corrupt JSON, old version, no API key in the key          |
| Connectivity (T5)       | `isOnlineFrom`; reconnect guard refreshes once after flapping (fake timers)          |
| Error mapping (T6)      | Friendly messages for no internet, timeout, 401, 5xx, API errors                     |
| Dates                   | Date, range and time formatting, including partial end dates                         |
| Cache fallback          | Online saves, offline reads, failure prefers saved copy, page 2 not saved            |
| Token storage           | Saved in SecureStore, never in AsyncStorage, corrupt value ignored                   |
| Session                 | Offline start with cached profile; logout clears tokens and profile                  |
| Favourites persistence  | Saved after change, restored after restart, grouping order                           |
| API adapter             | Key added, echoed key removed, failure status, quota message                         |
| Components (RNTL)       | `FavouriteButton` toggles; `OfflineBanner` shows only when offline                   |

_Add a screenshot of the passing test run here._

## Folder structure

```
src/
├─ App.tsx                 # providers: Redux, safe area, network monitor
├─ navigation/             # RootNavigator, AuthStack, MainTabs, stacks, typed params
├─ screens/                # auth, home, details, favourites, profile, Splash
├─ components/             # AppButton, AppTextInput, CricketCard, FavouriteButton,
│                          # OfflineBanner, LastUpdated, LoadingSkeleton, …
├─ features/
│  ├─ auth/                # authApi, authSlice, schemas, session restore/logout
│  ├─ cricket/             # cricketApi, mappers, types, __fixtures__
│  ├─ favourites/          # slice, persistence listener, selectors
│  └─ offline/             # networkSlice, cacheFallbackBaseQuery
├─ services/
│  ├─ http/                # cricketClient (CricketData adapter), dummyJsonClient
│  ├─ storage/             # tokenStorage, userStorage, favouritesStorage, cacheStorage
│  └─ network/             # networkMonitor (NetInfo)
├─ store/                  # store, root reducer, typed hooks, listener middleware
├─ hooks/  theme/  types/  utils/  constants/
```

Tests live next to the code they test, in `__tests__/` folders.

## Key decisions

<!-- Rewrite each decision in your own words before submitting – the brief requires it. -->

1. **Expo instead of React Native CLI.** _(your words)_
2. **Redux Toolkit with RTK Query instead of thunks.** _(your words)_
3. **Feature-based folders with a single API adapter.** _(your words)_
4. **How the offline-first twist works.** _(your words)_
5. **Tokens in the secure store only; favourites kept after logout.** _(your words)_

## Known limitations

- **Teams are countries.** CricketData's `/countries` lists all 249 countries, not only cricket-playing nations, and cannot be searched.
- **Quota.** The free plan allows 100 requests a day; when it is used up the app shows saved data or "Daily data limit reached".
- **API key in the app.** `EXPO_PUBLIC_` values are bundled into the app and can be extracted. That is acceptable for a free coursework key, but a production app would call the API through its own backend.
- **Registration is simulated** (see [Authentication](#authentication)).
- **Offline paging.** Only the first page of each list is saved, to keep storage small; scrolling for more pages pauses while offline.

## AI usage

See [AI_USAGE.md](AI_USAGE.md).
