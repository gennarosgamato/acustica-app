import type { Metadata } from "next";
import Link from "next/link";
import { getWorks } from "@/lib/content";
import { pageMeta, breadcrumbJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import CtaRilievo from "@/components/CtaRilievo";
import PlaceholderImage from "@/components/PlaceholderImage";

export const dynamic = "force-dynamic";

export const metadata: Metadata = pageMeta({
  title: "Lavori realizzati | Alessio Acustica",
  description: "Casi studio con misure del riverbero prima e dopo l'intervento: ristoranti, bar, uffici. Foto e numeri reali dei lavori.",
  path: "/lavori",
});

export default async function Page() {
  const works = await getWorks();
  const showingExamples = works.length > 0 && works.every((w) => w.example);
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "" }, { name: "Lavori realizzati", path: "/lavori" }])} />
      <h1 className="font-display text-4xl font-bold text-salvia-900">Lavori realizzati</h1>
      <p className="mt-3 max-w-3xl leading-relaxed text-feltro-700">
        Ogni caso studio mostra il tempo di riverbero prima e dopo l&apos;intervento, misurato con fonometro.
        {showingExamples && <> I casi qui sotto sono <strong>esempi da sostituire con lavori reali</strong>.</>}
      </p>
      {works.length === 0 && (
        <p className="mt-8 rounded-xl border border-feltro-200 bg-white p-5 text-feltro-700">
          Nessun lavoro pubblicato al momento: torna presto, i primi casi studio stanno arrivando.
        </p>
      )}
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {works.map((w) => (
          <article key={w.slug} className="rounded-xl border border-feltro-200 bg-white p-5">
            <PlaceholderImage label={w.title} />
            <h2 className="mt-4 font-display text-lg font-bold text-salvia-900">{w.title}</h2>
            <p className="mt-2 text-sm text-feltro-700">{w.summary}</p>
            {typeof w.beforeRt === "number" && typeof w.afterRt === "number" && (
              <p className="mt-3 text-sm font-semibold text-salvia-800">Riverbero: da {w.beforeRt.toFixed(1)} s a {w.afterRt.toFixed(1)} s</p>
            )}
            <Link href={`/lavori/${w.slug}`} className="mt-3 inline-block font-semibold text-salvia-700 underline">Vedi il caso →</Link>
          </article>
        ))}
      </div>
      <CtaRilievo />
    </>
  );
}
