import type { Metadata } from "next";
import Link from "next/link";
import { ConfirmBanner } from "@/components/ConfirmBanner";
import { game, googlePrivacyUrl, policyUpdated } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description:
    "Privacy policy for the BlockMora Android game: on-device progress, Google AdMob, and the data the app does not collect.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <article className="prose-legal mx-auto max-w-3xl px-5 py-14">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">
        Legal
      </p>
      <h1 className="mt-3 text-4xl font-extrabold tracking-tight">Privacy policy</h1>
      <p className="mt-3 text-sm text-muted">
        Effective date: {policyUpdated}. Last updated: {policyUpdated}.
      </p>
      <div className="mt-6">
        <ConfirmBanner />
      </div>

      <h2>Who this policy covers</h2>
      <p>
        This policy describes {game.name}, the Android puzzle game with package
        name {game.packageName}, version {game.versionName} (version code{" "}
        {game.versionCode}), and this website. The description is based on the
        application source code inspected on {policyUpdated}. It does not
        describe a developer account system, because the game does not create
        one.
      </p>

      <h2>Information the game stores on the device</h2>
      <p>The game writes two values with on-device storage:</p>
      <ul>
        <li>Coin balance, stored under the key @blockmora/coins.</li>
        <li>
          The highest unlocked level, stored under the key @blockmora/level.
          There are {game.levels} levels.
        </li>
      </ul>
      <p>
        The current board, the pieces in the tray, and the score for the round
        are kept in memory while the app is open. The source code does not
        write the best score, the board, or a player name to storage. Closing
        the app can discard the in-memory score. Coins and the unlocked level
        remain on the device until the app storage is cleared or the app is
        uninstalled.
      </p>
      <p>
        The game does not ask for a name, email address, phone number, password,
        or contact list. It has no sign-in.
      </p>

      <h2>Advertising and Google AdMob</h2>
      <p>
        The Android app uses the Google Mobile Ads SDK through
        react-native-google-mobile-ads to show a banner, an interstitial, a
        rewarded video, and an app open ad. A rewarded video that finishes can
        add {game.adCoins} in-game coins. The banner and the app open ad do not
        add coins. An interstitial can appear on every second Play again after
        a round ends.
      </p>
      <p>
        Before ads start, the app calls Google’s User Messaging Platform
        consent gathering, with a four-second timeout. If that call fails or
        times out, the app still continues and can initialise ads. The ad
        request configuration sets a maximum ad content rating of PG. That
        rating limits ad content. It is not an age check of the player.
      </p>
      <p>
        The app’s own Android manifest requests the internet permission. It
        does not itself declare the advertising-ID permission. The Google
        Mobile Ads SDK is built to use the Android advertising identifier, and
        the merged release manifest should be checked before the Play Data
        safety form is submitted. The game code does not read that identifier
        directly.
      </p>
      <p>
        Ad requests are sent to Google. Google’s handling of that data is
        described in{" "}
        <a href={googlePrivacyUrl}>Google’s privacy policy</a>.
      </p>

      <h2>Network checks</h2>
      <p>
        The game requires an internet connection. It reads the device network
        state on the phone. When a player uses Try again and the connection is
        up but reachability is still unknown, the app sends an HTTPS HEAD
        request to https://connectivitycheck.gstatic.com/generate_204. The
        source code does not attach an account identifier or the coin balance
        to that request. The network itself reveals a connection address to
        that Google endpoint.
      </p>

      <h2>Information this website handles</h2>
      <p>
        This website is a static set of pages. Its code does not show ads, set
        analytics cookies, or provide an account. It has no contact form. If a
        hosting company serves the site, that company may keep ordinary server
        logs, such as IP address and browser type. Those logs are controlled by
        the host, not by a database in this project.
      </p>

      <h2>Data sharing</h2>
      <p>
        There is no BlockMora server that receives gameplay. The app does not
        contain an analytics SDK or a crash-reporting SDK in its dependency
        list. Data that leaves the device, in the inspected code, is the ad
        traffic handled by Google Mobile Ads and the optional connectivity
        check to Google. Those services can process data outside the country
        where the phone is used. Details are in{" "}
        <a href={googlePrivacyUrl}>Google’s privacy policy</a>.
      </p>

      <h2>Retention and deletion</h2>
      <p>
        Coins and the unlocked level stay in app storage until they are
        overwritten by play, the app storage is cleared, or the app is
        uninstalled. Android can clear that storage from Settings, Apps,
        BlockMora, Storage. There is no account to delete, and the app has no
        button that sends a deletion request to a developer server, because no
        such server copy exists.
      </p>
      <p>
        Advertising data held by Google is subject to Google’s own retention
        and the controls described in Google’s policy. This game cannot delete
        Google’s advertising logs from inside the app.
      </p>

      <h2>Security</h2>
      <p>
        Android backup is turned off in the app manifest. The on-device coin
        and level values are stored by the app storage library. The game code
        does not add its own encryption around those values. Ad requests and
        the connectivity check use HTTPS. There is no BlockMora account
        password to protect.
      </p>

      <h2>Children</h2>
      <p>
        The source code does not ask the player’s age and does not say that the
        game is directed to children. The PG ad-content setting is only a limit
        on ad creatives. A store age rating and any “designed for families”
        choice have to be made by the developer in the store console. This
        policy does not claim a children’s audience or an age restriction that
        the app does not enforce.
      </p>

      <h2>Privacy rights</h2>
      <p>
        Because the game has no account and no developer-held profile, there is
        no login from which a player can download a profile. Local progress can
        be removed on the device as described above. Rights that apply to
        advertising data held by Google are exercised with Google. A direct
        request to the developer needs the support email that is still missing
        from the source code. See the <Link href="/support">support page</Link>.
      </p>

      <h2>iOS</h2>
      <p>
        {game.name} is not on the App Store. The iOS project inspected with the
        Android game is not a released app. That project contains a Google
        sample AdMob app identifier, one SKAdNetwork entry, and no App Tracking
        Transparency usage description. It also contains an empty location
        usage string, while the game code does not read location. Those iOS
        details must be corrected before an App Store release, and this policy
        would need to be updated to match the shipped iOS build.
      </p>

      <h2>Changes</h2>
      <p>
        When this policy changes, the updated text and the last-updated date
        will be published on this page. The page is public. It does not require
        an account, a download, or a region check in the website code.
      </p>

      <h2>Contact</h2>
      <p>
        A developer name and support email are not present in the game source.
        Until they are added on the <Link href="/support">support page</Link>, this
        policy is not ready to paste into Google Play as the final contact
        record.
      </p>
    </article>
  );
}
