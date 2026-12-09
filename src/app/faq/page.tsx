import type { Metadata } from "next";
import { getFaqs } from "@/lib/content";
import { pageMeta, breadcrumbJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import CtaRilievo from "@/components/CtaRilievo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = pageMeta({
  title: "Domande frequenti | Alessio Acustica",
  description: "Le risposte alle domande più comuni: costi del rilievo, tempi, posa senza chiusura del locale e verifica finale.",
  path: "/faq",
});

export default async function Page() {
  const faqs = await getFaqs();
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "" }, { name: "Domande frequenti", path: "/faq" }])} />
      <JsonLd data={{
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      }} />
      <h1 className="font-display text-4xl font-bold text-salvia-900">Domande frequenti</h1>
      <p className="mt-3 max-w-3xl leading-relaxed text-feltro-700">Se non trovi la tua domanda, chiamaci o scrivici: ti rispondiamo entro 1 giorno lavorativo.</p>
      <div className="mt-8 max-w-3xl space-y-4">
        {faqs.map((f) => (
          <details key={f.q} className="rounded-xl border border-feltro-200 bg-white p-5">
            <summary className="cursor-pointer font-display text-lg font-bold text-salvia-900">{f.q}</summary>
            <p className="mt-2 text-feltro-700">{f.a}</p>
          </details>
        ))}
      </div>
      <CtaRilievo />
    </>
  );
}
