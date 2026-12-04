import type { Metadata } from "next";
import Link from "next/link";
import { ConfirmBanner } from "@/components/ConfirmBanner";
import { game, policyUpdated } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms and conditions",
  description:
    "Terms for using BlockMora, including virtual coins, advertisements, and the internet requirement.",
  alternates: { canonical: "/terms-and-conditions" },
};

export default function TermsPage() {
  return (
    <article className="prose-legal mx-auto max-w-3xl px-5 py-14">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">
        Legal
      </p>
      <h1 className="mt-3 text-4xl font-extrabold tracking-tight">
        Terms and conditions
      </h1>
      <p className="mt-3 text-sm text-muted">Last updated: {policyUpdated}.</p>
      <div className="mt-6">
        <ConfirmBanner />
      </div>

      <h2>The game</h2>
      <p>
        {game.name} is a block puzzle. You place pieces on an 8×8 board and
        clear full lines. These terms cover the Android app, package{" "}
        {game.packageName}, and this website. The game is not offered for
        download from this website.
      </p>

      <h2>Availability</h2>
      <p>
        {game.name} is not currently published on Google Play or the App Store.
        Store availability can change later. A page on this site must not be
        read as a claim that a store listing is live.
      </p>

      <h2>Internet</h2>
      <p>
        The game is built so that it does not run while the device is offline.
        A weak connection can pause play until the connection is usable again.
      </p>

      <h2>Coins</h2>
      <p>
        Coins are a game balance stored on the device. Clearing a level adds 10
        coins plus the level number. After a failed board, playing again costs{" "}
        {game.retryCost} coins. A completed rewarded video can add {game.adCoins}{" "}
        coins. The first attempt at a level does not spend coins. Coins have no
        cash value. They cannot be sold, transferred, or redeemed for money.
        Clearing app storage or uninstalling the app removes them.
      </p>

      <h2>Advertising</h2>
      <p>
        The Android game shows Google ads, including a banner, an interstitial,
        a rewarded video, and an app open ad. Ads are provided by Google. A
        rewarded coin grant happens only when the app records that the reward
        was earned. Closing an ad without that reward does not add coins.
      </p>

      <h2>Acceptable use</h2>
      <p>
        Do not attempt to interfere with the app, the ad SDK, or another
        person’s device. Do not present in-game coins as real currency.
      </p>

      <h2>The website</h2>
      <p>
        The pages on this site are for information, the privacy policy, these
        terms, and support notes. They are not the game. They do not create an
        account.
      </p>

      <h2>Disclaimer</h2>
      <p>
        The game and this website are provided as available. The source code
        does not promise uninterrupted ads, a particular coin balance after a
        reinstall, or that a store review will approve the app. To the extent
        the law allows a disclaimer, the developer is not liable for loss of
        in-game coins, which have no cash value.
      </p>

      <h2>Law</h2>
      <p>
        The game source does not name the developer’s country. No governing law
        is stated here until the developer confirms it. Mandatory consumer
        rights in the player’s country still apply where the law says they
        cannot be waived.
      </p>

      <h2>Changes</h2>
      <p>
        Updated terms will be posted on this page with a new date. Continued
        use of a later build means the terms posted here at that time apply to
        that build.
      </p>

      <h2>Contact</h2>
      <p>
        Support contact details are not in the game source yet. Use the{" "}
        <Link href="/support">support page</Link> for what the app can and cannot do
        today.
      </p>
    </article>
  );
}
