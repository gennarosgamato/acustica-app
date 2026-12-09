import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSession } from "@/lib/auth";
import { getPost, getPosts } from "@/lib/content";
import { pageMeta, breadcrumbJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import CtaRilievo from "@/components/CtaRilievo";
import PreviewBanner from "@/components/PreviewBanner";

export const dynamic = "force-dynamic";

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const session = await getSession();
  const p = await getPost((await params).slug, !!session);
  if (!p) return {};
  const meta = pageMeta({ title: p.seoTitle, description: p.seoDescription, path: `/blog/${p.slug}` });
  // Le bozze in anteprima non devono finire su Google.
  if (p.status && p.status !== "PUBBLICATO") return { ...meta, robots: { index: false, follow: false } };
  return meta;
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const session = await getSession();
  const p = await getPost((await params).slug, !!session);
  if (!p) notFound();
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "" }, { name: "Blog", path: "/blog" }, { name: p.title, path: `/blog/${p.slug}` }])} />
      {p.status && p.status !== "PUBBLICATO" && <PreviewBanner kind="articolo" />}
      <JsonLd data={{
        "@type": "Article",
        headline: p.title,
        description: p.seoDescription,
        datePublished: p.date,
        author: { "@type": "Organization", name: "Alessio Acustica" },
        publisher: { "@type": "Organization", name: "Alessio Acustica" },
      }} />
      <article className="prose max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-salvia-600">{p.category} · {new Date(p.date).toLocaleDateString("it-IT", { day: "numeric", month: "long", year: "numeric" })} · {p.author}</p>
        <h1 className="font-display text-4xl font-bold text-salvia-900">{p.title}</h1>
        {p.body.map((para, i) => <p key={i}>{para}</p>)}
      </article>
      <CtaRilievo />
    </>
  );
}
