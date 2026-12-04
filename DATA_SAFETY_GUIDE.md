# Google Play Data safety guide

Date: 4 December 2026.

This is a recommendation for the Play Console Data safety form. It is not a completed console submission. Answers below come from the BlockMora source at `C:\Users\GamaZone\BlockRush` and from the behaviour of the Google Mobile Ads SDK that the app depends on. Where the source does not prove a console answer, the item is marked unverified.

Play’s form asks about data collected and shared off the device, including data handled by SDKs. Data that stays on the device is generally not “collected” in that form. Confirm the current wording in Play Console, because Google changes the questionnaire.

Official references:

- Google privacy policy: https://policies.google.com/privacy
- Google Play User Data policy: https://support.google.com/googleplay/android-developer/answer/10144311
- Declare your app’s data use: https://support.google.com/googleplay/android-developer/answer/10787469
- Advertising ID: https://support.google.com/googleplay/android-developer/answer/6048248

## Recommended declarations

| Topic | Recommendation from the code | Evidence |
| --- | --- | --- |
| Does the app collect or share user data? | Yes. The Google Mobile Ads SDK sends ad requests off the device. The game’s own code does not upload coins or level. | `react-native-google-mobile-ads` in `package.json`. `AdsProvider.tsx` calls `MobileAds().initialize()`. |
| Data collected by the developer’s own servers | No developer server exists. | No network API in the game except AdMob and the connectivity URL. |
| Device or other IDs | Declare the advertising ID as collected and shared for advertising, if the merged manifest includes the SDK permission. The app manifest itself does not name `AD_ID`. | `AndroidManifest.xml` has `INTERNET` only. SDK use is in `src/ads`. Unverified until the merged release manifest is inspected. |
| App activity | Ad interactions can be processed by Google as part of ad serving. Do not declare gameplay progress as collected; coins and level are not uploaded. | `AsyncStorage` keys in `App.tsx`. Ad hooks in `App.tsx`. |
| Location | Do not declare location from the game code. Android does not request a location permission. | `AndroidManifest.xml`. |
| Personal info, financial info, messages, photos, audio, files, calendar, contacts | Not present in the game code. Do not declare them. | No such APIs in `package.json` or the app source. |
| Health, fitness, sensitive info | Not present. | No related code. |
| Crash logs or diagnostics as a developer SDK | Do not declare a crash SDK. None is installed. | `package.json`. |
| Purpose: advertising | Yes, for the AdMob data. | Banner, interstitial, rewarded, and app open units in `src/ads/adUnits.ts`. |
| Purpose: app functionality | The connectivity check is a functional network probe, not an analytics product. Declare it only if Play’s form treats that request as collection. The probe sends no app payload. | `OfflineGate.tsx` `HEAD` to `connectivitycheck.gstatic.com`. |
| Purpose: account management | No. There is no account. | No auth code. |
| Data shared with third parties | Yes, with Google, through AdMob and the connectivity endpoint. | Same files as above. |
| Encrypted in transit | Yes for the requests the app code makes: ads SDK calls and the HTTPS connectivity check. | `https://` probe. Ad SDK traffic is HTTPS in Google’s SDK. |
| Encrypted at rest by the app | Do not claim this. AsyncStorage values are not wrapped by app-level encryption. | `App.tsx` `setItem` of plain strings. |
| Users can request deletion | There is no account and no server copy of gameplay. Local coins and level can be removed by clearing app storage or uninstalling. There is no in-app “delete my data” request to the developer. For data Google holds from ads, point players to Google’s policy. Do not answer that the app provides a developer-hosted deletion tool. | No deletion endpoint. `allowBackup` is false. |
| Temporary processing | Not used as a Play exception in the code. | — |
| Data the user provides | The player does not type a profile. Rewarded-ad completion is an action, not a form. | `App.tsx`. |

## Third-party SDK behaviour

`react-native-google-mobile-ads` 17.4.0 initialises the Google Mobile Ads SDK. Google’s SDK uses the advertising identifier on Android when the permission is in the merged app, requests ads, and can use the User Messaging Platform. The app calls `AdsConsent.gatherConsent()` and continues after four seconds even if that call fails. That is a product fact. It is not, by itself, a record that every player in every region completed a consent choice.

`@react-native-community/netinfo` reads network state on the device. It is not an analytics product in this app.

`@react-native-async-storage/async-storage` stores two strings on the device.

`react-native-reanimated` and `react-native-worklets` are UI libraries. They are not data-collection products in this app.

## Consent and the privacy policy link

Missing in the mobile app today:

- No privacy-policy URL in the Android project.
- No in-app screen that opens the policy.
- Consent gathering can time out and ads can still initialise.

Do not change the game until that work is approved. Play Console still needs a public HTTPS privacy policy URL. After this website is deployed, that URL is `https://<domain>/privacy-policy`.

## Unverified — confirm before submitting the form

1. Open the merged release `AndroidManifest` and see whether `com.google.android.gms.permission.AD_ID` was added by the SDK.
2. Read Google’s current SDK data-disclosure sheet for Mobile Ads SDK 25.x and match any extra categories Google lists, such as diagnostics. This guide does not add categories the BlockMora code does not show.
3. Decide the target age group and whether the app is directed to children. The code does not.
4. Add the legal name and support email to the website before pasting the policy URL into Play.
5. Do not mark the app as Designed for Families unless the whole families policy is met. Nothing in the code opts into that program.
6. iOS is not this Play form. The iOS project still uses a sample AdMob app id and has no tracking-permission string.

## Suggested Play Console text

Short description of collection, if a free-text field is available:

“BlockMora stores coins and unlocked level on the device only. The app does not create an account. Google Mobile Ads serves a banner, interstitial, rewarded ad, and app open ad. Advertising data is processed by Google under Google’s privacy policy. The app does not upload gameplay to a developer server.”
