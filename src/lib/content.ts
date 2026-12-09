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
        }));
      }
    } catch {
      // Database non raggiungibile: fallback ai dati di default.
    }
  }
  return WORKS;
}

export async function getWork(slug: string): Promise<Work | undefined> {
  const works = await getWorks();
  return works.find((w) => w.slug === slug);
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

export async function getPost(slug: string): Promise<Post | undefined> {
  const posts = await getPosts();
  return posts.find((p) => p.slug === slug);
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
// Restituisce null se non esiste, se è una bozza o se il DB non è raggiungibile.
export async function getPageBySlug(slug: string): Promise<CmsPage | null> {
  const prisma = getPrisma();
  if (!prisma) return null;
  try {
    const p = await prisma.page.findUnique({ where: { slug } });
    if (!p || !p.published) return null;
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
