import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-url";

// Consignes pour les robots des moteurs de recherche (servies à /robots.txt) :
// tout le site peut être indexé, et le plan du site est indiqué.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
