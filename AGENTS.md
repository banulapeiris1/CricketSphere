This is an Expo/React Native mobile application. Prioritize mobile-first patterns, performance, and cross-platform compatibility.

## Expo has changed — do not trust your training data

Expo ships breaking changes every SDK release. APIs you remember are likely renamed, moved, or removed. Before writing any code that touches an Expo, EAS, or React Native API:

1. Read the major version of the `expo` package in `package.json`.
2. Fetch the matching versioned docs: `https://docs.expo.dev/versions/v<major>.0.0/`
3. For anything else, fetch https://docs.expo.dev/llms.txt — an index of all Expo docs with corrections to common LLM misconceptions. Follow its links to the specific page you need; never answer from memory.

## Commands

Use `bunx` instead of `npx` if the project uses bun (`bun.lock` present).

```bash
npx expo install <package>  # ALWAYS use instead of npm/yarn/pnpm/bun add — resolves SDK-compatible versions
npx expo start              # start the dev server
npx expo lint               # lint
npx tsc --noEmit            # typecheck
npx expo-doctor             # diagnose dependency and config issues
npx expo install --fix      # fix incompatible package versions
```

Run lint and typecheck before declaring any task done.

## Navigation & Routing

- This project uses **React Navigation** (not Expo Router) — this is a deliberate project decision.
- Navigators and the typed param lists (`types.ts`) live in `src/navigation/`. Screens live in `src/screens/<area>/`.
- `src/App.tsx` is the root component (providers). There are no file-based routes.
- Details screens receive only `{ id }` as a route param and fetch their own data.
- Docs: https://reactnavigation.org/docs/getting-started

## Project rules

- The folder layout follows Section 9 of the project development document: `src/features/<feature>/` holds API, slices, schemas and types; `src/services/` holds HTTP clients, storage and the network monitor; `src/components/` holds shared UI.
- State: Redux Toolkit + RTK Query (`src/store/`, `src/features/`).
- Auth tokens go in `expo-secure-store` only — never AsyncStorage, Redux or logs. Only `src/services/storage/tokenStorage.ts` touches them.
- Icons: Feather from `@expo/vector-icons/Feather` only.
- Colours, spacing and type sizes come from `src/theme/` via `useAppTheme()`; touch targets are at least 48 dp.
- Environment values use `EXPO_PUBLIC_` variables in `.env` (read as `process.env.EXPO_PUBLIC_X`). Never commit `.env` files or secrets; only `.env.example`.
- Before committing: `npm run lint`, `npm run typecheck` and `npm test` must all pass.

## Building with EAS

Use EAS to build, sign, and submit the app in the cloud (`eas build`, `eas submit`) and to ship over-the-air updates (`eas update`) — no local Xcode or Android Studio required. Run EAS CLI as `bunx eas-cli <command>` in Bun projects, or `npx eas-cli@latest <command>` otherwise; substitute that for bare `eas` in docs examples.
Docs: https://docs.expo.dev/eas/index.md

## Rules

- If `ios/` and `android/` directories do not exist, they are generated (Continuous Native Generation). Never create or edit them by hand — configure native behavior in `app.json` and config plugins.
- Expo Go only includes its bundled native modules. After adding a library with native code, the app needs a development build: `npx expo run:ios|android` locally, or `eas build --profile development`.
- Prefer recommended Expo modules over third-party libraries, and check your available skills before adding dependencies. Docs: https://docs.expo.dev/versions/latest/index.md
