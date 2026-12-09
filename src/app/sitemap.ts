import type { MetadataRoute } from "next";
import { SITE, SOLUTIONS, SECTORS, WORKS, POSTS, ZONES } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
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
    url: `${SITE.url}${p}`,
    lastModified: now,
    changeFrequency: p === "" ? "weekly" : "monthly",
    priority: p === "" ? 1 : 0.8,
  }));
  for (const s of SOLUTIONS) urls.push({ url: `${SITE.url}/soluzioni/${s.slug}`, lastModified: now, changeFrequency: "monthly", priority: 0.9 });
  for (const s of SECTORS) urls.push({ url: `${SITE.url}/settori/${s.slug}`, lastModified: now, changeFrequency: "monthly", priority: 0.9 });
  for (const w of WORKS) urls.push({ url: `${SITE.url}/lavori/${w.slug}`, lastModified: now, changeFrequency: "monthly", priority: 0.7 });
  for (const p of POSTS) urls.push({ url: `${SITE.url}/blog/${p.slug}`, lastModified: new Date(p.date), changeFrequency: "monthly", priority: 0.7 });
  for (const z of ZONES) urls.push({ url: `${SITE.url}/zone/${z.slug}`, lastModified: now, changeFrequency: "monthly", priority: 0.8 });
  return urls;
}
