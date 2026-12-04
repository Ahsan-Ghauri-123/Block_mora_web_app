import type { MetadataRoute } from "next";
import { siteOrigin } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = "2026-12-04";
  return ["/", "/privacy-policy", "/terms-and-conditions", "/support"].map(
    (path) => ({
      url: `${siteOrigin}${path}`,
      lastModified,
    }),
  );
}
