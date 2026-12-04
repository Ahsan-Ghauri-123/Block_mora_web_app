import Image from "next/image";
import Link from "next/link";
import { nav } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-ink/90 backdrop-blur">
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/brand/icon-512.png"
            alt=""
            width={36}
            height={36}
            className="h-9 w-9 rounded-lg"
          />
          <span className="text-sm font-extrabold tracking-[0.18em]">
            BLOCKMORA
          </span>
        </Link>
        <input id="site-nav" type="checkbox" className="nav-toggle" />
        <label
          htmlFor="site-nav"
          className="nav-button cursor-pointer rounded-md border border-line px-3 py-2 text-sm font-semibold text-soft"
        >
          Menu
        </label>
        <nav className="nav-links absolute inset-x-0 top-full flex-col gap-1 border-b border-line bg-ink p-4 md:static md:flex-row md:items-center md:gap-6 md:border-0 md:bg-transparent md:p-0">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-2 py-2 text-sm font-semibold text-muted hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
