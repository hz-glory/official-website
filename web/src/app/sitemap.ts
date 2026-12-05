import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n";
import { listSeoPaths } from "@/lib/seo";
import { getSiteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const site = getSiteUrl();
  const now = new Date();

  return locales.flatMap((locale) =>
    listSeoPaths().map((path) => ({
      url: `${site}/${locale}${path}`,
      lastModified: now,
      changeFrequency: path === "" ? "weekly" : "monthly",
      priority:
        path === ""
          ? 1
          : path === "/pilot" || path === "/contact" || path === "/compute"
            ? 0.9
            : 0.7,
    })),
  );
}
