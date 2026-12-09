import type { Metadata } from "next";
import Link from "next/link";
import { getZones } from "@/lib/content";
import { pageMeta, breadcrumbJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import CtaRilievo from "@/components/CtaRilievo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = pageMeta({
  title: "Zone servite | Alessio Acustica",
  description: "Dove lavoriamo: sopralluoghi e installazioni nelle città della zona servita, solo dove ci sono lavori reali da mostrare.",
  path: "/zone",
});

export default async function Page() {
  const zones = await getZones();
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "" }, { name: "Zone servite", path: "/zone" }])} />
      <h1 className="font-display text-4xl font-bold text-salvia-900">Zone servite</h1>
      <p className="mt-3 max-w-3xl leading-relaxed text-feltro-700">
        Pubblichiamo una pagina per città solo dove ci sono lavori reali da mostrare. Se la tua città non c&apos;è ancora, scrivici: valutiamo il sopralluogo.
      </p>
      {zones.length === 0 && (
        <p className="mt-8 rounded-xl border border-feltro-200 bg-white p-5 text-feltro-700">
          Nessuna zona pubblicata al momento.
        </p>
      )}
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {zones.map((z) => (
          <article key={z.slug} className="rounded-xl border border-feltro-200 bg-white p-5">
            <h2 className="font-display text-xl font-bold text-salvia-900">{z.city}</h2>
            <p className="mt-2 text-feltro-700">{z.text}</p>
            <Link href={`/zone/${z.slug}`} className="mt-3 inline-block font-semibold text-salvia-700 underline">Vedi la pagina →</Link>
          </article>
        ))}
      </div>
      <CtaRilievo />
    </>
  );
}
