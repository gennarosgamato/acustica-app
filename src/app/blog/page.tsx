import type { Metadata } from "next";
import Link from "next/link";
import { POSTS } from "@/lib/data";
import { pageMeta, breadcrumbJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import CtaRilievo from "@/components/CtaRilievo";

export const metadata: Metadata = pageMeta({
  title: "Blog e guide | Alessio Acustica",
  description: "Guide semplici sul comfort acustico: riverbero, costi, recensioni e soluzioni per ristoranti, bar, uffici e hotel.",
  path: "/blog",
});

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "" }, { name: "Blog", path: "/blog" }])} />
      <h1 className="font-display text-4xl font-bold text-salvia-900">Blog e guide</h1>
      <p className="mt-3 max-w-3xl leading-relaxed text-feltro-700">Articoli che rispondono alle domande dei clienti, in parole semplici.</p>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {POSTS.map((p) => (
          <article key={p.slug} className="rounded-xl border border-feltro-200 bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-salvia-600">{p.category} · {new Date(p.date).toLocaleDateString("it-IT", { day: "numeric", month: "long", year: "numeric" })}</p>
            <h2 className="mt-2 font-display text-lg font-bold text-salvia-900">{p.title}</h2>
            <p className="mt-2 text-sm text-feltro-700">{p.excerpt}</p>
            <Link href={`/blog/${p.slug}`} className="mt-3 inline-block font-semibold text-salvia-700 underline">Leggi →</Link>
          </article>
        ))}
      </div>
      <CtaRilievo />
    </>
  );
}
