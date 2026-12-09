import type { MetadataRoute } from "next";
import { SITE } from "@/lib/data";

// Statico e senza lettura dal DB: robots.txt deve rispondere subito,
// altrimenti Lighthouse segnala "robots.txt is not valid" per timeout
// (la versione dinamica con getSite() faceva un round-trip al database).
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/admin", "/api/"] }],
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
