# BlockMora privacy audit

Audit date: 4 December 2026.

Scope: the React Native game at `C:\Users\GamaZone\BlockRush`, inspected only. This website project did not modify that game.

## What the game is

BlockMora is an 8×8 block puzzle. Package name `com.blockmora.puzzle`. Android `versionName` 1.0, `versionCode` 1. There are 120 levels. Clearing a level grants `10 + level` coins. A failed board can be replayed for 10 coins. A completed rewarded ad grants 50 coins. The game does not run while the connection state is offline.

Evidence: `android/app/build.gradle`, `src/game/levels.ts`, `src/components/OfflineGate.tsx`, `App.tsx`.

## Accounts and identity

No sign-in, account creation, email field, or profile exists. An account-deletion page was not added to the website because there is no account to delete.

## Data stored on the device

`App.tsx` reads and writes only:

- `@blockmora/coins`
- `@blockmora/level`

Both use `@react-native-async-storage/async-storage`. The best-score value is React state for the open session. The inspected source does not persist it. The board and tray are also memory only.

Android `allowBackup` is `false` in `android/app/src/main/AndroidManifest.xml`.

The app code does not encrypt those stored strings itself. Do not tell players that local progress is encrypted.

## Permissions

The app manifest requests `android.permission.INTERNET` only. It does not request location, contacts, camera, microphone, photos, or the advertising-ID permission by name.

The iOS `Info.plist` for `ios/Blockmora` contains an empty `NSLocationWhenInUseUsageDescription`. The game code does not read location. That empty key should be removed before an App Store submission. It is not evidence that the game collects location.

## Network check

`@react-native-community/netinfo` listens to on-device connectivity. `probeInternet()` in `OfflineGate.tsx` sends `HEAD https://connectivitycheck.gstatic.com/generate_204` when Try again runs and the device is connected but reachability is still unknown. No coin balance or player identifier is added to that request.

## Advertising

Dependency: `react-native-google-mobile-ads` 17.4.0 in the game `package.json`. A debug build log reported Google Mobile Ads SDK 25.5.0 as the library default.

`src/ads/AdsProvider.tsx`:

- Calls `AdsConsent.gatherConsent()` with a 4 second timeout.
- On timeout or failure, the function continues.
- Then sets `MaxAdContentRating.PG` and calls `MobileAds().initialize()`.

Ad formats used from `App.tsx` and `src/ads/adUnits.ts`: banner, interstitial, rewarded, and app open.

The app source does not contain a privacy-policy URL, an in-app link to this website, or a persistent record of the consent result beyond what the Google UMP SDK stores itself.

The Android app id in `app.json` is the production AdMob app id. The iOS `GADApplicationIdentifier` in `ios/Blockmora/Info.plist` is Google’s public sample app id `ca-app-pub-3940256099942544~1458002511`. iOS also has a single `SKAdNetworkItems` entry and no `NSUserTrackingUsageDescription`.

Advertising identifier: the game code never reads the advertising ID itself. Google’s Mobile Ads SDK uses it as part of serving ads. The app manifest does not declare `com.google.android.gms.permission.AD_ID`. Confirm the merged release manifest before answering Play’s advertising-ID question. This audit did not open a built release manifest.

## Analytics and crash reporting

No Firebase, Crashlytics, Sentry, or other analytics package is in the game `package.json`. `console.error` is used if ad initialisation throws. That is a local log, not a crash-reporting service.

## Data the developer receives

No application server, database, or upload endpoint exists in the game. Coins and level do not leave the device through the game’s own code. Ad traffic and the optional connectivity check are sent to Google.

## Children

No age gate and no children’s-service declaration exist in the code. `MaxAdContentRating.PG` limits ad creatives. It does not set the app’s audience.

## Website

This site is a static export. It does not embed ads, analytics, or a form. Hosting logs, if a host is used later, are outside this repository.

## Missing before publication

1. Developer or company legal name.
2. Support email.
3. Country, if a governing law will be named.
4. Privacy-policy URL inside the Android app and in Play Console. The app does not link to one today.
5. Confirmation of the merged Android advertising-ID permission.
6. A decision on whether consent may time out and still allow ad initialisation.
7. iOS sample AdMob id, missing tracking-permission text, empty location string, and incomplete SKAdNetwork list, before any App Store build.
8. Play App Signing with a private upload key. The release build type still points at the debug signing config. Do not treat a debug-signed file as the store upload.
9. Target audience and whether the app is directed at children. The code does not decide this.
