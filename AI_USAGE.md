# AI usage – CricketSphere (234154L)

<!-- Review and edit this file in your own words before submitting. Every example below really happened in this project. -->

## Tools used

| Tool                                 | Used for                                                                                         |
| ------------------------------------ | ------------------------------------------------------------------------------------------------ |
| Claude Code (Claude Opus, Anthropic) | Project setup, scaffolding of features, tests, debugging tool errors, first drafts of the README |

I did not use AI to choose the domain, twist or API requirements – those come from the brief and my index number. I wrote the project development document first and gave it to the AI as the specification, so the architecture, folder layout, screens and test list come from that document.

## How I used it

- **Feature by feature.** Each feature (auth, cricket API, favourites, offline-first, UI polish) was done on its own `feat/…` branch and merged through a pull request that I reviewed.
- **I approved every push and merge.** The AI committed locally; I checked the diff, ran the app on my phone, and pushed.
- **Checks before every commit:** `npm run lint`, `npm run typecheck` and `npm test` had to pass.
- **Secrets:** the CricketData API key stays in my `.env` file (git-ignored). I never pasted it into the chat.

## Where AI output was wrong or needed correcting

| #   | What the AI first did or assumed                                               | Problem                                                                                                     | What we changed                                                                                                                   |
| --- | ------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Displayed country flags with React Native's `Image`                            | CricketData flags are **SVG**, which `Image` cannot draw – the flags were blank                             | Switched to `expo-image`, which renders SVG                                                                                       |
| 2   | Stored API responses as they came back                                         | The API **echoes the API key** inside each response, so the key would have been saved in the cache          | The adapter (`cricketClient.ts`) now removes the echoed key before anything is stored; a test checks this                         |
| 3   | Used the default `jest-expo` setup                                             | Tests failed with ES-module errors from `immer`, then `react-redux`                                         | Added those packages (and RTK, redux, reselect) to `transformIgnorePatterns`                                                      |
| 4   | Installed test tools with `expo install -- --save-dev`                         | They landed in `dependencies` instead of `devDependencies`                                                  | Moved them to `devDependencies`                                                                                                   |
| 5   | Put the favourite heart button inside the card's pressable area                | Nested buttons are a problem for screen readers – VoiceOver could not reach the heart separately            | Made the heart a sibling of the card's button                                                                                     |
| 6   | Planned to rely on RTK Query's `refetchOnReconnect` alone                      | `setupListeners` listens to **browser** `online`/`offline` events, which do not exist in React Native       | Connected NetInfo to `setupListeners` by hand in `networkMonitor.ts`, with a 1.5 s delay so a flapping signal refreshes only once |
| 7   | Typed the offline base query's `meta` as `CacheMeta \| undefined`              | TypeScript error: RTK Query requires `meta` to be an object                                                 | Changed it to `Partial<CacheMeta>` (an empty object on errors)                                                                    |
| 8   | In `OfflineBanner`, set state inside a `useEffect` for the "Back online" strip | ESLint `react-hooks/set-state-in-effect` error                                                              | Worked out "back online" from the stored reconnect time instead                                                                   |
| 9   | Wrote component tests with a synchronous `render`                              | React Native Testing Library 14 made `render` and `fireEvent` async – "render function has not been called" | Added `await` to `render` and `fireEvent`; replaced the non-existent `toHaveAccessibilityState` with `toBeSelected()`             |
| 10  | Ran Jest in the main folder                                                    | Jest also ran test copies inside the `.claude/` worktree folder                                             | Added `<rootDir>/.claude/` to `testPathIgnorePatterns`                                                                            |
| 11  | Assumed a newly registered account could log in                                | DummyJSON does not save new users, so they cannot log in                                                    | Documented this in the README, with the demo account to use instead                                                               |

## What I checked myself

<!-- Tick each item only after you have really done it. -->

- [ ] Ran the app on my iPhone with Expo Go: login, browsing, details, favourites, logout and session restore.
- [ ] Tested offline mode with Airplane Mode: the banner, saved lists, favourites, and the refresh when the connection returned.
- [ ] Read every pull request diff before merging.
- [ ] Confirmed the API key does not appear in any commit.

## What I learned

<!-- Write 3–5 sentences in your own words: e.g. why RTK Query, how the offline cache works, why tokens go in SecureStore. -->
