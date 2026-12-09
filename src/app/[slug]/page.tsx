// Pagina pubblica per le pagine create nel CMS (/admin/pagine).
// Le rotte statiche esistenti (chi-siamo, contatti, blog, lavori, …) hanno
// precedenza su questa dinamica, quindi i loro slug non cambiano.
// Se lo slug non corrisponde a una Page pubblicata del database: 404.
//
// Formato del campo `content` delle Page (scritto dal pannello, vedi
// ContentForm): sezioni [{type, ...}] dove type può essere:
//   "text"    { text }            -> paragrafi (una riga vuota = nuovo paragrafo)
//   "heading" { text | title }    -> titolo di sezione (h2)
//   "list"    { items: string[] } -> elenco puntato
// Una stringa semplice viene trattata come una sola sezione "text".
// Sezioni di altro tipo con un campo text vengono rese come paragrafi.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSession } from "@/lib/auth";
import { getPageBySlug, type CmsPage } from "@/lib/content";
import { pageMeta, breadcrumbJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import CtaRilievo from "@/components/CtaRilievo";
import PreviewBanner from "@/components/PreviewBanner";

export const dynamic = "force-dynamic";

type Section = {
  type?: string;
  text?: string;
  title?: string;
  items?: string[];
};

function sectionsFrom(content: unknown): Section[] {
  if (Array.isArray(content)) {
    return content.filter((s): s is Section => !!s && typeof s === "object");
  }
  if (typeof content === "string" && content.trim()) {
    return [{ type: "text", text: content }];
  }
  return [];
}

function paragraphs(text: string): string[] {
  return text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const session = await getSession();
  const p = await getPageBySlug((await params).slug, !!session);
  if (!p) return {};
  const meta = pageMeta({
    title: p.seoTitle ?? `${p.title} | Alessio Acustica`,
    description: p.seoDescription ?? "",
    path: `/${p.slug}`,
  });
  // Le bozze in anteprima non devono finire su Google.
  if (!p.published) return { ...meta, robots: { index: false, follow: false } };
  return meta;
}

function renderSection(s: Section, i: number) {
  if (s.type === "heading") {
    return (
      <h2 key={i} className="mt-8 font-display text-2xl font-bold text-salvia-900">
        {s.text ?? s.title ?? ""}
      </h2>
    );
  }
  if (s.type === "list" && Array.isArray(s.items)) {
    return (
      <ul key={i} className="mt-4 list-disc space-y-1 pl-6 leading-relaxed text-feltro-700">
        {s.items.map((it, j) => (
          <li key={j}>{it}</li>
        ))}
      </ul>
    );
  }
  const text = s.text ?? s.title ?? "";
  if (!text) return null;
  return paragraphs(text).map((para, j) => (
    <p key={`${i}-${j}`} className="mt-4 leading-relaxed text-feltro-700">
      {para}
    </p>
  ));
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug;
  const session = await getSession();
  const p: CmsPage | null = await getPageBySlug(slug, !!session);
  if (!p) notFound();
  const sections = sectionsFrom(p.content);
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "" }, { name: p.title, path: `/${p.slug}` }])} />
      {!p.published && <PreviewBanner kind="pagina" />}
      <article className="max-w-3xl">
        <h1 className="font-display text-4xl font-bold text-salvia-900">{p.title}</h1>
        {sections.length === 0 ? (
          <p className="mt-4 leading-relaxed text-feltro-700">
            Questa pagina è in fase di completamento: torna presto a visitarla.
          </p>
        ) : (
          sections.map((s, i) => renderSection(s, i))
        )}
      </article>
      <CtaRilievo />
    </>
  );
}
