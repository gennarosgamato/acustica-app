import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSector, SECTORS } from "@/lib/data";
import { pageMeta, breadcrumbJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import CtaRilievo from "@/components/CtaRilievo";
import PlaceholderImage from "@/components/PlaceholderImage";

export function generateStaticParams() {
  return SECTORS.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = getSector((await params).slug);
  if (!s) return {};
  return pageMeta({ title: s.seoTitle, description: s.seoDescription, path: `/settori/${s.slug}` });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const s = getSector((await params).slug);
  if (!s) notFound();
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "" }, { name: "Settori", path: "/settori/ristoranti-e-pizzerie" }, { name: s.title, path: `/settori/${s.slug}` }])} />
      <article className="prose max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-salvia-600">Settori</p>
        <h1 className="font-display text-4xl font-bold text-salvia-900">{s.title}</h1>
        <p className="text-lg font-medium text-salvia-800">{s.problem}</p>
        <PlaceholderImage label={s.title} />
        {s.body.map((p, i) => <p key={i}>{p}</p>)}
      </article>
      <nav aria-label="Altri settori" className="mt-10">
        <h2 className="font-display text-xl font-bold text-salvia-900">Altri settori</h2>
        <ul className="mt-3 space-y-2">
          {SECTORS.filter((x) => x.slug !== s.slug).map((x) => (
            <li key={x.slug}><a className="font-semibold text-salvia-700 underline" href={`/settori/${x.slug}`}>{x.title} →</a></li>
          ))}
        </ul>
      </nav>
      <CtaRilievo />
    </>
  );
}
