# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is the React Native mobile app for Vocably (iOS & Android). Part of Vocably monorepo (parent dir: `/packages`). Language-learning tool allowing users to select words/phrases while reading and learn via flashcards with spaced repetition.

## Prerequisites

1. React Native environment setup (see [React Native docs](https://reactnative.dev/docs/environment-setup?guide=native&package-manager=npm))
2. Dependencies from parent monorepo `/packages` must be built first:
   ```bash
   cd ../scripts && node build-packages.mjs
   ```

## Development Commands

### Initial Setup

```bash
npm install
npm run reset-ios          # Reset iOS build (rm -rf ios/build ios/Pods && pod-install)
npm run reset-android      # Reset Android build
```

### Running Dev Server

```bash
npm start                  # Start the Expo dev server (Metro; with Safari extension dev setup)
npm run ios               # Run on iOS simulator
npm run android           # Run on Android emulator
npm run list-devices      # List available iOS simulators
```

### Testing & Linting

```bash
npm test                              # Jest (preset @react-native/jest-preset)
npm test -- src/TagsSelector          # Single folder or file
```

- Specs are co-located with the source as `*.spec.ts` / `*.spec.tsx`.
- Components and hooks are tested with React Native Testing Library 14 (`render`, `renderHook`, `userEvent`; all async, so `await` them). Query by `testID`.
- No mocks: no `jest.mock` and no `jest.fn()`. Callbacks record into plain arrays, state lives in small harness components, and third-party clients run in their real disabled mode (e.g. `new PostHog(key, { disabled: true })`). Fake timers are used only to let animations and countdowns finish inside `act()`.
- `jest.setup.ts` initialises i18next with the English resources, so `t()` returns real English text.
- Modules that load a native module with no JS fallback at import time (`react-native-localize` via `src/i18n`, `react-native-sound` via `PlaySound`, `@aws-amplify/*`, clipboard, gesture handler) cannot be loaded in Jest without mocks. Keep testable logic in modules that don't import them (e.g. `src/auth/authStatusStorage.ts` instead of `AuthContainer`, `i18next` instead of `src/i18n`).
- `react-native-mmkv` (and so `asyncAppStorage`) works in Jest: it switches to its own in-memory store, and `jest.setup.ts` puts the Nitro proxy in `global` so the import doesn't fail. Clear it with `asyncAppStorage.clearAll()` between tests.
- Don't import `@sentry/react-native` at module level in code under test: it starts a timer on import that keeps Jest from exiting (see the lazy `require` in `src/useAsync.ts`).
- Code that calls the API is tested against an in-process HTTP server configured through `configureApi` (see `src/languages/LanguagesContainer.spec.tsx`), not a mocked client.

There is no linting configured for this project.

## Driving the App in the iOS Simulator

Navigate the running app through the accessibility tree, not screenshots.

- Use the `agent-device` skill (`npx agent-device ...`). `snapshot -i` lists interactive elements with their refs and `testID`s; act with `press id=<testID>`, `fill id=<testID> "text"`, `scroll down --until id=<testID>`.
- `axe` (`/opt/homebrew/bin/axe`) is a lower-level alternative: `axe describe-ui --udid <udid>` dumps the tree, `axe tap --id <testID> --udid <udid>` taps.
- Take a screenshot only to check something visual (layout, colors) or when the snapshot comes back sparse. Never tap by coordinates when an element has a `testID`.
- Prefer `id=` over `label=`: labels change with the UI language.

### testID Conventions

Every interactive element (buttons, pressables, inputs, switches, list items, menu items, tab bar buttons) has a `testID`. React Native maps it to `accessibilityIdentifier` on iOS.

- kebab-case, prefixed by screen or component: `login-submit`, `settings-sign-out`, `study-grade-strong`, `tab-look-up`.
- Repeated items carry their data: `` `card-edit-${card.source}` ``, `` `language-option-${item.key}` ``, `` `app-language-${locale.code}` ``.
- Components rendered once per screen set their IDs internally: `search-input`, `search-submit`, `source-language-button`, `target-language-button`, `chat-input`, `chat-send`.
- Shared components forward a `testID` prop: `ListItem`, `ListSwitch`, `PressableScale`, `PlaySound`, `VocablyInputText`, `StudyStepSwitch`; `ui/Tag` takes `closeTestID` for its close button.
- Tab bar buttons use `tabBarButtonTestID` (`tab-cards`, `tab-look-up`, `tab-tools`, `tab-settings`).
- When adding an interactive element, give it a `testID`. When an element you need to reach has none, add one in the source instead of falling back to coordinates or screenshots.

## User interface language

The system interface is expected to be translated into the following languages:

- English (en) - default
- Russian (ru)
- Ukrainian (uk)
- Brazilian Portuguese (pt)
- Spanish (es)
- Turkish (tr)
- Vietnamese (vi)
- Chinese (zh) - Simplified Chinese, labelled `简体中文` in the app language picker
- Chinese (zh-TW) - Traditional Chinese, labelled `繁體中文` in the app language picker
- Polish (pl), labelled `Polski` in the app language picker
- Slovak (sk), labelled `Slovenčina` in the app language picker
- Czech (cs), labelled `Čeština` in the app language picker

The translation files are located in `src/i18n/locales`.

`src/i18n/lolcales/en.ts` is used ased as baseline that provides types for other translation typescript files.

Device locale detection (`src/i18n/detectLocale.ts`) goes through `parseLocale()` from `@vocably/model`, because `zh` and `zh-TW` cannot be told apart by the first two letters of a language tag (`zh-Hans-CN` is `zh`, `zh-Hant-HK` is `zh-TW`). Chinese has only the `_other` plural form. Polish, Slovak and Czech need `_one`, `_few`, `_many` and `_other` (see the root CLAUDE.md for which of `_many`/`_other` is the 5+ form in each).

Avoid plurals app states (e.g. "Загружаю" instead of "Загружаем"). There is only one person behind the app. Using plurals as "We" or "Us" is not appropriate.

## Architecture

### App Structure

- **Entry point**: `index.js` - registers App and ShareExtensionApp
- **Root**: `src/App.tsx` - nested provider hierarchy (Theme → Navigation → PostHog → Auth → CustomerInfo → Notifications → UserMetadata → Languages → TranslationPreset → RootModalStack)
- **Navigation**: React Navigation v7 (stack, tabs, drawer)
- **State management**: React Context
- **Decks**: `src/languages/LanguagesContainer.tsx` is a thin React wrapper (`useSyncExternalStore`) over the local-first store from `@vocably/decks` (`packages/decks`), with MMKV (`asyncAppStorage`) as its storage. Deck logic belongs in the package, not in the container.

### Key Directories

```
src/
├── auth/              # AWS Amplify auth (Cognito)
├── study/             # Flashcard study UI & SRS logic
├── Settings/          # Settings stack screens
├── ShareIntent/       # iOS Share Extension integration
├── LookUpScreen/      # Word lookup & analysis
├── DeckStack/         # Deck management & notifications
├── Onboarding/        # First-run experience
├── Welcome/           # Welcome screens
├── ChatWithCard/      # AI chat with cards
├── TranslationPreset/ # Language pair management
├── ui/                # Reusable UI components
├── loaders/           # Loading states
```

### Tech Stack

- React Native 0.85.3 / React 19.2.3
- Expo SDK 56 modules (bare app, no Expo Go / config plugins)
- AWS Amplify 6 (auth)
- expo-notifications (push notifications)
- React Navigation 7
- React Native Paper 5 (UI components)
- RevenueCat (in-app purchases)
- Sentry (error tracking)
- PostHog (analytics)
- TypeScript 5

### Key Features

- **iOS Safari Extension**: Built from `../packages/ios-extension`, copied to `ios/Vocably for Safari/Resources`
- **Share Extension**: Separate app target for iOS/Android share intent
- **Push Notifications**: `expo-notifications` on the device, sent by the backend through AWS Pinpoint (see below)
- **Audio playback**: `react-native-sound` for pronunciation
- **Shared Storage**: `react-native-shared-group-preferences` for iOS extension data sharing

## Expo Modules

The app is a bare React Native app with Expo SDK 56 modules. SDK 56 is the one that targets React Native 0.85.3 (check `expo-template-bare-minimum@sdk-<n>` before bumping either). It requires iOS 16.4, the app's minimum.

- **Native setup** was applied by hand, following the SDK 56 bare template: `AppDelegate: ExpoAppDelegate` with `ExpoReactNativeFactory` (the window still starts in `SceneDelegate`), `use_expo_modules!` and Expo's autolinking command in the `Podfile`, `ExpoReactHostFactory` + `ApplicationLifecycleDispatcher` in `MainApplication.kt`, `ReactActivityDelegateWrapper` in both activities, and Expo autolinking in `android/settings.gradle`. Don't re-run `npx install-expo-modules`: it overwrites the Xcode bundle phase (dropping the Sentry wrapper) and emits APIs SDK 56 no longer has.
- **Config plugins don't run.** When adding an Expo package, apply what its `plugin/` would do (permissions, Info.plist keys, entitlements) by hand.
- **Expo replaces the global `fetch`** with its own, which ignores the `cache` option. On iOS `AppDelegate.swift` gives it a session without the system HTTP cache (`makeFetchSessionConfiguration`). Don't remove that: iOS would turn a 304 into a 200 with an old body, and the decks sync would save an old deck over the current one. Android keeps its HTTP cache (OkHttp), so a conditional request must carry the standard `If-None-Match` for OkHttp to bypass it (`etagHeaders` in `packages/api/src/cache.ts`). Re-check both when upgrading Expo.
- **npm nests Expo's own packages** under `node_modules/expo/node_modules` (`@expo/cli`, `expo-modules-autolinking`, …), so native build files resolve them with `{ paths: [require.resolve('expo/package.json')] }`. `babel-preset-expo` is a direct devDependency so Babel can find it.
- **Bundling goes through the Expo CLI**: `npm start` runs `expo start`, and release builds run `expo export:embed` (the `CLI_PATH`/`BUNDLE_COMMAND` exports in the Xcode "Bundle React Native code and images" phase, `cliFile`/`bundleCommand` in `android/app/build.gradle`). `react-native start` with the Expo Metro config can't produce source maps. The bundle root stays `index`.
- **Metro**: `metro.config.js` builds on `getSentryExpoConfig` and then _assigns_ `watchFolders`, `resolver.nodeModulesPaths` and `resolver.extraNodeModules`, so the `@vocably/*` packages resolve to `../packages/*` and everything else only from `mobile-app/node_modules` (Expo's own monorepo detection would otherwise widen both). `package.json` `overrides` pin every `metro*` package to the version `@expo/metro` uses, so the CLI and Expo share one Metro.
- **`patches/expo-modules-jsi+*.patch`**: ExpoModulesJSI's "Build ExpoModulesJSI xcframework" phase runs a nested `xcodebuild`, which under Xcode 27 sometimes prints `error: the following command failed with exit code 0 but produced no further output` for a step that succeeded. Xcode fails the archive on any `error:` line from a script, so the patch rewrites that one line to a `note:`. Re-check it when upgrading Expo.
- **iOS Debug link errors** on `Sealable`/`ShadowNode` symbols mean `ios/Pods/React-Core-prebuilt` holds the release-flavor framework: `rm -rf ios/Pods/React-Core-prebuilt ~/Library/Caches/CocoaPods/Pods/External/React-Core-prebuilt && cd ios && pod install`.

## Push Notifications

- `src/pushNotifications.ts` wraps `expo-notifications`: permission state for `DeckStack/NotificationsModal.tsx`, the foreground handler, and the raw APNs/FCM device token (`getDevicePushTokenAsync`, not an Expo push token), which `src/registerPushToken.ts` sends to `POST /push-token`.
- The backend sends through Pinpoint (`packages/backend/src/lambdas/notifications-sender/sendPushMessage.ts`). Android gets a data-only FCM message carrying both `title`/`message` (read by expo-notifications) and `pinpoint.notification.*` (read by app versions that still have Amplify push), so keep both until those versions are gone.
- `ExpoAppDelegate` forwards the APNs callbacks; `AppDelegate.swift` must not implement them without calling `super`.

### Cards Notifications

Notifications with a random card (source and translation) are scheduled on the device, without the server. Code is in `src/cardsNotifications/`, the settings UI (per language) is `src/DeckStack/notifications/CardsNotifications.tsx`.

- Available only to users with `cardsNotifications: true` in their static metadata (`node setCardsNotifications.mjs <email> <true|false>` in `dashboard/`). Without it the settings are hidden and the scheduler cancels what is pending.
- `planCardsNotifications.ts` is the pure planner. iOS keeps at most 64 pending notifications per app, so it plans 60 cards across all enabled languages, plus one last notice asking the user to open the app. New cards get a slot on the day they were added or the next day.
- `CardsNotificationsScheduler` replaces the whole plan when the app becomes active and when the cards, settings or UI language change. `CancelCardsNotificationsOnSignOut` has to stay outside `AuthFlow`.
- Identifiers start with `cards-notification-` (`identifiers.ts`); only those are ever cancelled.
- They must not produce badges: no `badge` in the content, `shouldSetBadge: false` in the foreground handler, and a separate Android channel (`cards`) with `showBadge: false`.

## Environment Variables

Uses `react-native-dotenv`, applied only outside `node_modules` (`babel.config.js`): besides `@env` imports it inlines every `process.env.X` from the bundler's environment, and Metro's workers set `JEST_WORKER_ID`, which made Reanimated run in its Jest mode. Required vars in `.env`:

- `API_BASE_URL` - Backend API endpoint
- `API_REGION` - AWS region
- `API_CARDS_BUCKET` - S3 bucket for card data

Files: `.env.dev`, `.env.prod` (`.env` gitignored, copied from these)

## iOS Extension Integration

Safari extension setup runs automatically with `npm start`:

```bash
npm run setup-safari-extension-dev   # Build dev + copy to ios/
npm run setup-safari-extension-prod  # Build prod + copy to ios/
npm run copy-ios-extension          # Copy built extension
```

## API Integration

Uses `@vocably/api` package from monorepo. Configured in `src/App.tsx`:

- Base URL from env
- JWT from AWS Amplify session
- Backend: AWS Lambda (see parent `/packages/backend`)

## Dependencies from Monorepo

External packages (must be built in parent):

- `@vocably/api` - API client
- `@vocably/model` - TypeScript types
- Other shared packages from `/packages`

## Common Patterns

### Authentication

- AWS Cognito via Amplify
- Custom storage: `src/auth/AuthStorage.ts`
- Managed by `src/auth/AuthContainer.tsx`

### Navigation

- Stack navigator in `src/RootModalStack.tsx`
- Tabs in `src/TabsNavigator.tsx`
- Deck stack in `src/DeckStack.tsx`

### Theming

- `src/ThemeProvider.tsx` wraps app
- React Native Paper theme + custom dark/light mode

### Analytics

- PostHog: `src/PostHogProvider.tsx`
- Sentry: initialized in `index.js`

## iOS Translation Extension (`ios/VocablyTranslate`)

A native Swift (SwiftUI) extension that makes Vocably the system translation app (Settings → Apps → Default Apps → Translation, iOS 18.4+). The extension point is `com.apple.public.translation-ui-provider`. It is an ExtensionKit extension, embedded by the `VocablyPro` target's "Embed ExtensionKit Extensions" phase. The `com.apple.developer.translation-app` entitlement is required on the app (iOS doesn't list it in Settings without it); the extension carries it too. Translation extensions are offline by default: the Info.plist key `com.apple.developer.translation-ui-provider.network-access = true` (in the app's and the extension's `Info.plist`) lets it reach the API. Without it a real device denies every request ("Path was denied by NECP policy"); the simulator doesn't enforce this.

- **Shared storage**: it opens the app's MMKV instance (`vocably`, multi-process mode) in the root of the `group.vocably.app` container, through the `MMKVAppExtension` pod. That pod is pinned to the MMKV core react-native-mmkv uses, so check `NitroMmkv.podspec` when upgrading react-native-mmkv. `src/mmkvStorage.ts` must stay in `multi-process` mode.
- **Ported logic**: `Core/` holds Swift ports of the app's logic. Each type points to its TypeScript source; keep both sides in sync when changing either.
  - `DeckStore`: `@vocably/decks` (`packages/decks/src/DecksStore.ts`) operations, the transformation queue and `sync`
  - `DeckTransformations`: `packages/decks/src/transformations.ts` and the deck serializer; `LanguageExtras` ports `packages/model-operations/src/languageExtras.ts`. Card extras (`data.extra`) live in `/files/language-extras-{language}.json`, not the deck file: the queue is shared with the app, so `DeckStore.sync` writes the extras file for the app's extra edits too, and `refresh` merges the extras back into the cards.
  - `PresetStore`: `TranslationPresetContainer`, language pairs
  - `Cards`: `makeCards`, `associateCards`
  - `LookUpModel`: `LookUpScreen`, `UnitsOfSpeechAnalyze`
- **Plain JSON**: decks, cards and transformations stay as `JSONValue`, so fields the extension doesn't know survive a round trip.
- **API**: look ups use the public API (`/analyze`, `/explain`, `/analyze-units-of-speech`). Deck sync uses the authenticated API with the Cognito ID token from the shared `auth` key; `AuthTokenProvider` refreshes it the way Amplify does and writes it back. `src/auth/AuthStorage.ts` therefore re-reads storage on every call. If the refresh token is rejected, the user is asked to open the app to sign in.
- **App side**: the app finishes the sync when it becomes active (`LanguagesContainer` calls `reload()` and `sync()` on the `@vocably/decks` store). `src/PersistCardsLimit.tsx` saves the cards limit under the `cardsLimit` key for the extension.
- **Dev/prod**: the "Generate Env" build phase turns `mobile-app/.env` (switched by `npm run setup-dev-env` / `setup-prod-env`) into the gitignored `Generated/Env.generated.swift`.
- **Strings**: `Resources/resources.json` holds the UI strings and language names, generated from `src/i18n/locales` and `@vocably/model`. Run `node scripts/generate-translate-extension-resources.mjs` after changing strings the extension uses (the `translateExtension` namespace and the others listed in the script).
- **Tests**: `cd ios/VocablyTranslate && swift test` runs the `Core/` tests on the Mac (`Package.swift`). The `VocablyTranslate` scheme builds the extension together with the app.

## Platform-Specific Code

Files with `.ios.tsx` or `.android.tsx` extensions for platform-specific implementations:

- `src/ShareIntent/ShareExtensionApp.ios.tsx`
- `src/ShareIntent/ShareExtensionApp.android.tsx`

## Troubleshooting

### Build Issues

```bash
npm run reset-ios          # Clear iOS build artifacts
npm run reset-android      # Clear Android build artifacts (incl. stale .cxx native caches)
cd ios && pod install      # Reinstall CocoaPods (iOS only)
```

If an Android build/deploy fails in CMake with `Imported target "ReactAndroid::jsi"
includes non-existent path .../.gradle/caches/.../transforms/...`, the `.cxx` native
build cache is stale (it hard-codes a Gradle transforms path that has since been
evicted). Run `npm run reset-android` to clear it.

### Metro Bundler

```bash
npm start -- --reset-cache # Clear Metro cache
```

### Dependencies

Ensure parent monorepo packages built:

```bash
cd ../scripts && node build-packages.mjs
```
