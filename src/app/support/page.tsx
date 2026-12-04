import type { Metadata } from "next";
import { ConfirmBanner } from "@/components/ConfirmBanner";
import { game, policyUpdated } from "@/lib/site";

export const metadata: Metadata = {
  title: "Support",
  description:
    "Support notes for BlockMora: local coins and level progress, no account, and the contact details still needed.",
  alternates: { canonical: "/support" },
};

export default function SupportPage() {
  return (
    <article className="prose-legal mx-auto max-w-3xl px-5 py-14">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">
        Help
      </p>
      <h1 className="mt-3 text-4xl font-extrabold tracking-tight">Support</h1>
      <p className="mt-4">
        {game.name} has no sign-in and no support inbox inside the app. This
        page records what the inspected app can do. It was last reviewed on{" "}
        {policyUpdated}.
      </p>
      <div className="not-prose mt-6">
        <ConfirmBanner />
      </div>

      <h2>Contact</h2>
      <p>
        No support email address is stored in the game project. Do not send
        personal data to a guessed address. When the developer adds an email,
        it will be published on this page and in the privacy policy.
      </p>

      <h2>Progress on the device</h2>
      <p>
        Coins and the unlocked level are saved only on that phone. They are not
        copied to a BlockMora account. Reinstalling, or clearing storage, starts
        that saved balance again from the device’s empty state.
      </p>
      <p>On Android, local data can be removed with:</p>
      <ul>
        <li>Settings</li>
        <li>Apps</li>
        <li>BlockMora</li>
        <li>Storage</li>
        <li>Clear storage or Clear data</li>
      </ul>
      <p>
        That step deletes the on-device coins and unlocked level. It does not
        delete advertising records held by Google.
      </p>

      <h2>Coins</h2>
      <p>
        A cleared level adds 10 coins plus the level number. Play again after a
        full board costs {game.retryCost} coins, and only when that balance is
        available. A finished rewarded ad can add {game.adCoins} coins. The
        banner is not a rewarded ad.
      </p>

      <h2>Connection</h2>
      <p>
        The game blocks play when it decides the device is offline. A weak
        connection shows a notice and a busy indicator instead of the board
        controls. Try again checks the connection again.
      </p>

      <h2>Stores</h2>
      <p>
        There is no Google Play listing and no App Store listing to link from
        here yet.
      </p>
    </article>
  );
}
