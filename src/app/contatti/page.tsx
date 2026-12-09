import type { Metadata } from "next";
import { getSite } from "@/lib/content";
import { pageMeta, breadcrumbJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import LeadForm from "@/components/LeadForm";

export const dynamic = "force-dynamic";

export const metadata: Metadata = pageMeta({
  title: "Contatti e preventivo | Alessio Acustica",
  description: "Richiedi il rilievo fonometrico o un preventivo: telefono, WhatsApp, email e modulo. Risposta entro 1 giorno lavorativo.",
  path: "/contatti",
});

export default async function Page() {
  const site = await getSite();
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "" }, { name: "Contatti", path: "/contatti" }])} />
      <h1 className="font-display text-4xl font-bold text-salvia-900">Contatti e preventivo</h1>
      <p className="mt-3 max-w-3xl leading-relaxed text-feltro-700">
        Raccontaci il tuo locale: ti rispondiamo entro <strong>1 giorno lavorativo</strong>. Per urgenze, chiama o scrivi su WhatsApp.
      </p>
      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <div className="space-y-4">
          <address className="rounded-xl border border-feltro-200 bg-white p-5 not-italic">
            <p className="font-semibold text-salvia-900">Telefono</p>
            <p><a className="text-salvia-700 underline" href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a></p>
            <p className="mt-3 font-semibold text-salvia-900">WhatsApp</p>
            <p><a className="text-salvia-700 underline" href={`https://wa.me/${site.whatsapp}`}>Scrivici su WhatsApp</a></p>
            <p className="mt-3 font-semibold text-salvia-900">Email</p>
            <p><a className="text-salvia-700 underline" href={`mailto:${site.email}`}>{site.email}</a></p>
            <p className="mt-3 font-semibold text-salvia-900">Orari</p>
            <p>{site.hours}</p>
            <p className="mt-3 font-semibold text-salvia-900">Zona servita</p>
            <p>{site.address}</p>
          </address>
        </div>
        <LeadForm sourcePage="contatti" />
      </div>
    </>
  );
}
