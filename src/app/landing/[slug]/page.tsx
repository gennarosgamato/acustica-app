// Rotta pubblica per le landing page create nel CMS (/admin/pagine).
// Una landing non pubblicata (bozza) si vede solo con una sessione
// admin/redattore valida, con il banner "Anteprima"; senza sessione è 404
// e non compare in sitemap. Le sezioni sono rese da LandingSections.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSession } from "@/lib/auth";
import { getLanding } from "@/lib/content";
import { pageMeta, breadcrumbJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import CtaRilievo from "@/components/CtaRilievo";
import LandingSections from "@/components/LandingSections";
import PreviewBanner from "@/components/PreviewBanner";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const slug = (await params).slug;
  const session = await getSession();
  const l = await getLanding(slug, !!session);
  if (!l) return {};
  const meta = pageMeta({
    title: l.seoTitle ?? `${l.title} | Alessio Acustica`,
    description: l.seoDescription ?? "",
    path: `/landing/${l.slug}`,
  });
  // Le bozze in anteprima non devono finire su Google.
  if (!l.published) return { ...meta, robots: { index: false, follow: false } };
  return meta;
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug;
  const session = await getSession();
  const l = await getLanding(slug, !!session);
  if (!l) notFound();
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "" }, { name: "Landing", path: "" }, { name: l.title, path: `/landing/${l.slug}` }])} />
      {!l.published && <PreviewBanner kind="landing" />}
      <LandingSections sections={l.sections} slug={l.slug} />
      <CtaRilievo />
    </>
  );
}
