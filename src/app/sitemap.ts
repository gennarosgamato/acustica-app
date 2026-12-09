import type { MetadataRoute } from "next";
import { SOLUTIONS, SECTORS } from "@/lib/data";
import { getWorks, getPosts, getZones, getSite, getPages, getLandings } from "@/lib/content";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const [site, works, posts, zones, cmsPages, landings] = await Promise.all([
    getSite(),
    getWorks(),
    getPosts(),
    getZones(),
    getPages(),
    getLandings(),
  ]);
  const staticPages = [
    "",
    "/il-problema-del-rumore",
    "/comfort-acustico-e-riverbero",
    "/il-metodo",
    "/rilievo-fonometrico",
    "/lavori",
    "/zone",
    "/chi-siamo",
    "/blog",
    "/faq",
    "/contatti",
    "/privacy",
    "/cookie",
  ];
  const urls: MetadataRoute.Sitemap = staticPages.map((p) => ({
    url: `${site.url}${p}`,
    lastModified: now,
    changeFrequency: p === "" ? "weekly" : "monthly",
    priority: p === "" ? 1 : 0.8,
  }));
  for (const s of SOLUTIONS) urls.push({ url: `${site.url}/soluzioni/${s.slug}`, lastModified: now, changeFrequency: "monthly", priority: 0.9 });
  for (const s of SECTORS) urls.push({ url: `${site.url}/settori/${s.slug}`, lastModified: now, changeFrequency: "monthly", priority: 0.9 });
  for (const w of works) urls.push({ url: `${site.url}/lavori/${w.slug}`, lastModified: now, changeFrequency: "monthly", priority: 0.7 });
  for (const p of posts) urls.push({ url: `${site.url}/blog/${p.slug}`, lastModified: new Date(p.date), changeFrequency: "monthly", priority: 0.7 });
  for (const z of zones) urls.push({ url: `${site.url}/zone/${z.slug}`, lastModified: now, changeFrequency: "monthly", priority: 0.8 });
  // Pagine create nel CMS, solo quelle pubblicate e solo se lo slug non
  // coincide con una rotta statica già elencata sopra.
  const staticPaths = new Set(staticPages);
  for (const p of cmsPages) {
    if (!p.published || staticPaths.has(`/${p.slug}`)) continue;
    urls.push({ url: `${site.url}/${p.slug}`, lastModified: now, changeFrequency: "monthly", priority: 0.7 });
  }
  // Landing create nel CMS, solo quelle pubblicate.
  for (const l of landings) {
    if (!l.published) continue;
    urls.push({ url: `${site.url}/landing/${l.slug}`, lastModified: now, changeFrequency: "monthly", priority: 0.8 });
  }
  return urls;
}
