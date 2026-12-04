import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Coins, Grid3x3, Layers3, Wifi } from "lucide-react";
import { game } from "@/lib/site";

export const metadata: Metadata = {
  title: "Official site",
  description:
    "BlockMora is an 8×8 block puzzle with 120 levels, line clears, and in-game coins. Not yet available on Google Play or the App Store.",
  alternates: { canonical: "/" },
};

const facts = [
  {
    icon: Grid3x3,
    title: "8×8 board",
    text: "Place a piece only where its whole shape fits. Full rows and columns clear.",
  },
  {
    icon: Layers3,
    title: "120 levels",
    text: "Each level asks for a set number of cleared lines. The next level unlocks on the device.",
  },
  {
    icon: Coins,
    title: "In-game coins",
    text: "Coins stay on the phone. They are not cash, and they cannot be withdrawn.",
  },
  {
    icon: Wifi,
    title: "Internet required",
    text: "The game does not run offline. A missing connection blocks play until the link returns.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-[1.1fr_0.9fr] md:py-24">
        <div className="rise">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-accent">
            Block puzzle
          </p>
          <h1 className="mt-4 text-5xl font-extrabold tracking-tight text-white md:text-6xl">
            Block<span className="text-accent">Mora</span>
          </h1>
          <p className="mt-4 text-xl text-gold">{game.tagline}</p>
          <p className="mt-5 max-w-xl text-base leading-7 text-muted">
            Fit colourful blocks onto an 8×8 board, clear lines, and work
            through {game.levels} levels. Progress and coins are stored on the
            device. The Android package name is {game.packageName}.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/privacy-policy"
              className="rounded-full bg-accent px-5 py-3 text-sm font-bold text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Privacy policy
            </Link>
            <Link
              href="/support"
              className="rounded-full border border-line px-5 py-3 text-sm font-bold text-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Support
            </Link>
          </div>
        </div>
        <figure className="rise mx-auto w-full max-w-sm rounded-[2rem] border border-line bg-panel p-3 shadow-2xl shadow-black/30">
          <Image
            src="/brand/gameplay-board.png"
            alt="BlockMora on Android in the light theme, level 1 of 120, score 200, with coloured blocks on the board."
            width={720}
            height={1056}
            className="h-auto w-full rounded-[1.4rem]"
          />
          <figcaption className="px-3 py-3 text-center text-xs text-muted">
            Android capture, light theme. The phone status bar and test banner
            are cropped out of this frame.
          </figcaption>
        </figure>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-16" aria-labelledby="play-heading">
        <h2 id="play-heading" className="text-2xl font-bold tracking-tight">
          How a round works
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {facts.map((fact) => (
            <article key={fact.title} className="rounded-2xl border border-line bg-panel/80 p-5">
              <fact.icon aria-hidden="true" className="text-accent" size={22} />
              <h3 className="mt-3 text-lg font-bold">{fact.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{fact.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-5 pb-20 md:grid-cols-2">
        <article className="rounded-2xl border border-line p-6">
          <h2 className="text-xl font-bold">Google Play</h2>
          <p className="mt-3 text-sm leading-6 text-muted">
            BlockMora is not listed on Google Play yet. There is no download
            button because a store link would not open the game.
          </p>
        </article>
        <article className="rounded-2xl border border-line p-6">
          <h2 className="text-xl font-bold">App Store</h2>
          <p className="mt-3 text-sm leading-6 text-muted">
            There is no App Store release. An iOS project exists in development,
            and it is not a published Apple app.
          </p>
        </article>
      </section>
    </>
  );
}
