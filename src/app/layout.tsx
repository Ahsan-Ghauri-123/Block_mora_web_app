import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { game, siteOrigin } from "@/lib/site";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: {
    default: `${game.name} — block puzzle`,
    template: `%s — ${game.name}`,
  },
  description:
    "BlockMora is an 8×8 block puzzle with 120 levels and in-game coins. Official site, privacy policy, and support.",
  applicationName: game.name,
  openGraph: {
    type: "website",
    siteName: game.name,
    title: `${game.name} — block puzzle`,
    description:
      "Place blocks, clear lines, and play 120 levels. Official BlockMora website.",
    images: [{ url: "/brand/icon-512.png", width: 512, height: 512, alt: "BlockMora icon" }],
  },
  twitter: {
    card: "summary",
    title: game.name,
    description: game.tagline,
    images: ["/brand/icon-512.png"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${outfit.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <SiteHeader />
        <main id="content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
