import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-url";

// Plan du site pour les moteurs de recherche (servi à /sitemap.xml).
// Une seule page : le site est une page unique.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteUrl, changeFrequency: "monthly", priority: 1 }];
}
