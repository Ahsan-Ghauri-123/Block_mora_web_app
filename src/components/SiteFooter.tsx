import Link from "next/link";
import { game } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 md:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="text-sm font-extrabold tracking-[0.18em]">BLOCKMORA</p>
          <p className="mt-3 max-w-md text-sm leading-6 text-muted">
            {game.tagline} An 8×8 block puzzle for Android. This site publishes
            the game information, privacy policy, and support notes. It does
            not run ads or analytics.
          </p>
        </div>
        <nav aria-label="Legal" className="grid content-start gap-2 text-sm">
          <Link className="text-soft underline-offset-4 hover:underline" href="/privacy-policy">
            Privacy policy
          </Link>
          <Link
            className="text-soft underline-offset-4 hover:underline"
            href="/terms-and-conditions"
          >
            Terms and conditions
          </Link>
          <Link className="text-soft underline-offset-4 hover:underline" href="/support">
            Support
          </Link>
        </nav>
      </div>
      <p className="border-t border-line px-5 py-4 text-center text-xs text-muted">
        © {new Date().getFullYear()} {game.name}. Not yet released on Google
        Play or the App Store.
      </p>
    </footer>
  );
}
