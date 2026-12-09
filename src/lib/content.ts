// Lettura dei contenuti del CMS.
//
// Regola unica per ogni entità: se il database è configurato e la tabella ha
// almeno una riga, si mostrano SOLO le righe del database (niente esempi
// mischiati ai contenuti reali). Se il database è assente, non raggiungibile
// o la tabella è vuota, si usano i dati di default di src/lib/data.ts.
// In questo modo un contenuto salvato dal pannello compare subito nel sito
// e nel pannello stesso, senza bisogno di un nuovo deploy.
import { getPrisma } from "./prisma";
import {
  SITE,
  WORKS,
  POSTS,
  FAQS,
  REVIEWS,
  ZONES,
  type Work,
  type Post,
  type FaqItem,
  type ReviewItem,
  type ZoneItem,
} from "./data";

export type SiteSettings = typeof SITE;

function paragraphs(body: string): string[] {
  return body
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}

// --- Lavori ---

export async function getWorks(admin = false): Promise<Work[]> {
  const prisma = getPrisma();
  if (prisma) {
    try {
      const total = await prisma.work.count();
      if (total > 0) {
        const rows = await prisma.work.findMany({
          where: admin ? {} : { published: true },
          orderBy: [{ order: "asc" }, { createdAt: "desc" }],
        });
        return rows.map((w) => ({
          slug: w.slug,
          title: w.title,
          sector: w.sector,
          city: w.city,
          beforeRt: w.beforeRt,
          afterRt: w.afterRt,
          beforeDb: w.beforeDb,
          afterDb: w.afterDb,
          summary: w.summary ?? "",
          body: w.body ?? "",
          example: false,
          published: w.published,
        }));
      }
    } catch {
      // Database non raggiungibile: fallback ai dati di default.
    }
  }
  return WORKS;
}

// Singolo lavoro. Con preview=true (sessione admin/redattore valida) si
// trova anche un lavoro non pubblicato, per l'anteprima; senza preview le
// bozze restano invisibili (404 nella rotta pubblica).
export async function getWork(slug: string, preview = false): Promise<Work | undefined> {
  const prisma = getPrisma();
  if (prisma) {
    try {
      const total = await prisma.work.count();
      if (total > 0) {
        const w = await prisma.work.findUnique({ where: { slug } });
        if (!w || (!preview && !w.published)) return undefined;
        return {
          slug: w.slug,
          title: w.title,
          sector: w.sector,
          city: w.city,
          beforeRt: w.beforeRt,
          afterRt: w.afterRt,
          beforeDb: w.beforeDb,
          afterDb: w.afterDb,
          summary: w.summary ?? "",
          body: w.body ?? "",
          example: false,
          published: w.published,
        };
      }
    } catch {
      // Database non raggiungibile: fallback ai dati di default.
    }
  }
  return WORKS.find((w) => w.slug === slug);
}

// --- Blog ---

export async function getPosts(admin = false): Promise<Post[]> {
  const prisma = getPrisma();
  if (prisma) {
    try {
      const total = await prisma.post.count();
      if (total > 0) {
        const rows = await prisma.post.findMany({
          where: admin ? {} : { status: "PUBBLICATO" },
          include: {
            author: { select: { name: true } },
            category: { select: { name: true } },
          },
          orderBy: { createdAt: "desc" },
        });
        return rows.map((p) => ({
          slug: p.slug,
          title: p.title,
          excerpt: p.excerpt ?? "",
          body: paragraphs(p.body),
          category: p.category?.name ?? "Guide",
          author: p.author?.name ?? "Alessio Acustica",
          date: p.createdAt.toISOString().slice(0, 10),
          seoTitle: p.seoTitle ?? `${p.title} | Alessio Acustica`,
          seoDescription: p.seoDescription ?? p.excerpt ?? "",
          status: p.status,
        }));
      }
    } catch {
      // Database non raggiungibile: fallback ai dati di default.
    }
  }
  return POSTS;
}

export async function getPost(slug: string, preview = false): Promise<Post | undefined> {
  const prisma = getPrisma();
  if (prisma) {
    try {
      const total = await prisma.post.count();
      if (total > 0) {
        const p = await prisma.post.findUnique({
          where: { slug },
          include: {
            author: { select: { name: true } },
            category: { select: { name: true } },
          },
        });
        if (!p || (!preview && p.status !== "PUBBLICATO")) return undefined;
        return {
          slug: p.slug,
          title: p.title,
          excerpt: p.excerpt ?? "",
          body: paragraphs(p.body),
          category: p.category?.name ?? "Guide",
          author: p.author?.name ?? "Alessio Acustica",
          date: p.createdAt.toISOString().slice(0, 10),
          seoTitle: p.seoTitle ?? `${p.title} | Alessio Acustica`,
          seoDescription: p.seoDescription ?? p.excerpt ?? "",
          status: p.status,
        };
      }
    } catch {
      // Database non raggiungibile: fallback ai dati di default.
    }
  }
  return POSTS.find((p) => p.slug === slug);
}

// --- FAQ ---

export async function getFaqs(): Promise<FaqItem[]> {
  const prisma = getPrisma();
  if (prisma) {
    try {
      const rows = await prisma.faq.findMany({ orderBy: { order: "asc" } });
      if (rows.length > 0) {
        return rows.map((f) => ({ q: f.question, a: f.answer, page: f.page }));
      }
    } catch {
      // Database non raggiungibile: fallback ai dati di default.
    }
  }
  return FAQS;
}

// --- Recensioni ---

export async function getReviews(admin = false): Promise<ReviewItem[]> {
  const prisma = getPrisma();
  if (prisma) {
    try {
      const total = await prisma.review.count();
      if (total > 0) {
        const rows = await prisma.review.findMany({
          where: admin ? {} : { published: true },
          orderBy: [{ order: "asc" }, { createdAt: "desc" }],
        });
        return rows.map((r) => ({
          author: r.author,
          business: r.business ?? undefined,
          text: r.text,
          rating: r.rating,
        }));
      }
    } catch {
      // Database non raggiungibile: fallback ai dati di default.
    }
  }
  return REVIEWS;
}

// --- Zone ---

export async function getZones(admin = false): Promise<ZoneItem[]> {
  const prisma = getPrisma();
  if (prisma) {
    try {
      const total = await prisma.zone.count();
      if (total > 0) {
        const rows = await prisma.zone.findMany({
          where: admin ? {} : { published: true },
          orderBy: [{ order: "asc" }, { city: "asc" }],
        });
        return rows.map((z) => ({ slug: z.slug, city: z.city, text: z.text ?? "" }));
      }
    } catch {
      // Database non raggiungibile: fallback ai dati di default.
    }
  }
  return ZONES;
}

export async function getZone(slug: string): Promise<ZoneItem | undefined> {
  const zones = await getZones();
  return zones.find((z) => z.slug === slug);
}

// --- Dati aziendali ---

export async function getSite(): Promise<SiteSettings> {
  const site: SiteSettings = {
    ...SITE,
    phone: process.env.NEXT_PUBLIC_PHONE ?? SITE.phone,
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? SITE.whatsapp,
    email: process.env.NEXT_PUBLIC_EMAIL ?? SITE.email,
  };
  const prisma = getPrisma();
  if (prisma) {
    try {
      const s =
        (await prisma.businessSettings.findUnique({ where: { id: "default" } })) ??
        (await prisma.businessSettings.findFirst({ orderBy: { updatedAt: "desc" } }));
      if (s) {
        return {
          ...site,
          name: s.siteName,
          url: s.siteUrl,
          phone: s.phone,
          whatsapp: s.whatsapp,
          email: s.email,
          address: s.address,
          hours: s.hours,
        };
      }
    } catch {
      // Database non raggiungibile: restano i valori di default/env.
    }
  }
  return site;
}

// --- Pagine create nel CMS (per l'elenco nel pannello) ---

export type CmsPage = {
  slug: string;
  title: string;
  seoTitle: string | null;
  seoDescription: string | null;
  // Sezioni componibili: [{type:"text", text:"..."}] (vedi src/app/[slug]/page.tsx).
  content: unknown;
  published: boolean;
};

export async function getPages(): Promise<{ slug: string; title: string; published: boolean }[]> {
  const prisma = getPrisma();
  if (prisma) {
    try {
      const rows = await prisma.page.findMany({ orderBy: { updatedAt: "desc" } });
      return rows.map((p) => ({ slug: p.slug, title: p.title, published: p.published }));
    } catch {
      return [];
    }
  }
  return [];
}

// Pagina CMS pubblicata per slug (per la rotta pubblica /[slug]).
// Con preview=true (sessione admin/redattore valida) si trova anche una
// bozza, per l'anteprima; senza preview le bozze restano 404.
// Restituisce null se non esiste o se il DB non è raggiungibile.
export async function getPageBySlug(slug: string, preview = false): Promise<CmsPage | null> {
  const prisma = getPrisma();
  if (!prisma) return null;
  try {
    const p = await prisma.page.findUnique({ where: { slug } });
    if (!p || (!preview && !p.published)) return null;
    return {
      slug: p.slug,
      title: p.title,
      seoTitle: p.seoTitle,
      seoDescription: p.seoDescription,
      content: p.content,
      published: p.published,
    };
  } catch {
    return null;
  }
}

// --- Landing page create nel CMS ---

// Formato canonico delle sezioni (scritto dal compositore del pannello, vedi
// src/components/admin/LandingComposer.tsx e reso da
// src/components/LandingSections.tsx). Ogni sezione ha `type` e campi liberi:
//   hero        { title, subtitle }
//   vantaggi    { title, items: string[] }
//   metodo      { title, items: string[] }        (passi in ordine)
//   prima-dopo  { title, beforeRt, afterRt, text }
//   galleria    { title, items: string[] }        (didascalie)
//   recensioni  { title, items: [{author, business?, text, rating?}] }
//   offerta     { title, text }
//   faq         { title, items: [{q, a}] }
//   form        { title? }
// Il renderer accetta anche forme tolleranti (items come stringhe
// "Autore | testo" / "Domanda | risposta", testo libero al posto di items).
export type LandingSection = {
  type: string;
  title?: string;
  subtitle?: string;
  text?: string;
  items?: unknown;
  beforeRt?: number | null;
  afterRt?: number | null;
  [key: string]: unknown;
};

export type LandingItem = {
  slug: string;
  title: string;
  seoTitle: string | null;
  seoDescription: string | null;
  sections: LandingSection[];
  published: boolean;
};

function landingSections(raw: unknown): LandingSection[] {
  if (!Array.isArray(raw)) return [];
  return raw.filter((s): s is LandingSection => !!s && typeof s === "object" && typeof (s as { type?: unknown }).type === "string");
}

function toLanding(row: { slug: string; title: string; seoTitle: string | null; seoDescription: string | null; sections: unknown; published: boolean }): LandingItem {
  return {
    slug: row.slug,
    title: row.title,
    seoTitle: row.seoTitle,
    seoDescription: row.seoDescription,
    sections: landingSections(row.sections),
    published: row.published,
  };
}

// Tutte le landing del DB (per l'elenco nel pannello). Le bozze sono incluse.
export async function getLandings(): Promise<LandingItem[]> {
  const prisma = getPrisma();
  if (!prisma) return [];
  try {
    const rows = await prisma.landing.findMany({ orderBy: { updatedAt: "desc" } });
    return rows.map(toLanding);
  } catch {
    return [];
  }
}

// Singola landing. Con preview=true si trova anche una bozza (anteprima);
// senza preview le bozze restano 404. Solo le pubblicate finiscono in sitemap.
export async function getLanding(slug: string, preview = false): Promise<LandingItem | null> {
  const prisma = getPrisma();
  if (!prisma) return null;
  try {
    const l = await prisma.landing.findUnique({ where: { slug } });
    if (!l || (!preview && !l.published)) return null;
    return toLanding(l);
  } catch {
    return null;
  }
}
