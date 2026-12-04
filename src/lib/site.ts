export const game = {
  name: "BlockMora",
  packageName: "com.blockmora.puzzle",
  versionName: "1.0",
  versionCode: 1,
  tagline: "Think. Place. Clear.",
  levels: 120,
  retryCost: 10,
  adCoins: 50,
} as const;

export const policyUpdated = "4 December 2026";

export const googlePrivacyUrl = "https://policies.google.com/privacy";

export const siteOrigin =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "http://localhost:3000";

export const nav = [
  { href: "/", label: "Home" },
  { href: "/privacy-policy", label: "Privacy" },
  { href: "/terms-and-conditions", label: "Terms" },
  { href: "/support", label: "Support" },
] as const;
