import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSolution, SOLUTIONS } from "@/lib/data";
import { pageMeta, breadcrumbJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import CtaRilievo from "@/components/CtaRilievo";
import PlaceholderImage from "@/components/PlaceholderImage";

export function generateStaticParams() {
  return SOLUTIONS.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = getSolution((await params).slug);
  if (!s) return {};
  return pageMeta({ title: s.seoTitle, description: s.seoDescription, path: `/soluzioni/${s.slug}` });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const s = getSolution((await params).slug);
  if (!s) notFound();
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "" }, { name: "Soluzioni", path: "/soluzioni/pannelli-a-soffitto" }, { name: s.title, path: `/soluzioni/${s.slug}` }])} />
      <JsonLd data={{ "@type": "Service", name: s.title, description: s.seoDescription, provider: { "@type": "Organization", name: "Alessio Acustica" } }} />
      <article className="prose max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-salvia-600">Soluzioni</p>
        <h1 className="font-display text-4xl font-bold text-salvia-900">{s.title}</h1>
        <PlaceholderImage label={s.title} />
        {s.body.map((p, i) => <p key={i}>{p}</p>)}
        <h2>Cosa ottieni</h2>
        <ul>{s.benefits.map((b) => <li key={b}>{b}</li>)}</ul>
      </article>
      <nav aria-label="Altre soluzioni" className="mt-10">
        <h2 className="font-display text-xl font-bold text-salvia-900">Altre soluzioni</h2>
        <ul className="mt-3 space-y-2">
          {SOLUTIONS.filter((x) => x.slug !== s.slug).map((x) => (
            <li key={x.slug}><a className="font-semibold text-salvia-700 underline" href={`/soluzioni/${x.slug}`}>{x.title} →</a></li>
          ))}
        </ul>
      </nav>
      <CtaRilievo />
    </>
  );
}
