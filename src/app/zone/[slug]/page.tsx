import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getZone, getZones } from "@/lib/content";
import { pageMeta, breadcrumbJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import CtaRilievo from "@/components/CtaRilievo";
import LeadForm from "@/components/LeadForm";

export const dynamic = "force-dynamic";

export async function generateStaticParams() {
  const zones = await getZones();
  return zones.map((z) => ({ slug: z.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const z = await getZone((await params).slug);
  if (!z) return {};
  return pageMeta({
    title: `Comfort acustico a ${z.city} | Alessio Acustica`,
    description: `Rilievo fonometrico e pannelli fonoassorbenti a ${z.city}: ristoranti, bar, uffici e hotel.`,
    path: `/zone/${z.slug}`,
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const z = await getZone((await params).slug);
  if (!z) notFound();
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "" }, { name: "Zone servite", path: "/zone" }, { name: z.city, path: `/zone/${z.slug}` }])} />
      <JsonLd data={{ "@type": "Service", name: `Comfort acustico a ${z.city}`, areaServed: { "@type": "City", name: z.city }, provider: { "@type": "Organization", name: "Alessio Acustica" } }} />
      <article className="prose max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-salvia-600">Zone servite</p>
        <h1 className="font-display text-4xl font-bold text-salvia-900">Comfort acustico a {z.city}</h1>
        <p>{z.text}</p>
        <p>Facciamo sopralluoghi a {z.city} per ristoranti, bar, uffici e hotel. Il rilievo fonometrico costa 100 €, scalati dal preventivo se procedi.</p>
      </article>
      <section aria-labelledby="form-zona" className="mt-10 max-w-2xl">
        <h2 id="form-zona" className="font-display text-2xl font-bold text-salvia-900">Richiedi il rilievo a {z.city}</h2>
        <div className="mt-4"><LeadForm sourcePage={`zone/${z.slug}`} /></div>
      </section>
      <CtaRilievo />
    </>
  );
}
