import type { Metadata } from "next";
import { pageMeta, breadcrumbJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import CtaRilievo from "@/components/CtaRilievo";
import PlaceholderImage from "@/components/PlaceholderImage";
import LeadForm from "@/components/LeadForm";
export const metadata: Metadata = pageMeta({
  title: "Rilievo fonometrico a 100 €, scalati dal preventivo | Alessio Acustica",
  description: "Rilievo fonometrico nel tuo locale: misura di rumore e riverbero con fonometro professionale. 100 €, scalati dal preventivo se procedi.",
  path: "/rilievo-fonometrico",
});

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "" }, { name: "Rilievo fonometrico", path: "/rilievo-fonometrico" }])} />
      
      <article className="prose max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-salvia-600">L'offerta</p>
        <h1 className="font-display text-4xl font-bold text-salvia-900">Rilievo fonometrico: 100 €, scalati dal preventivo</h1>
        <p>Il rilievo è il primo passo di ogni intervento. Veniamo nel tuo locale, misuriamo rumore e tempo di riverbero con un fonometro professionale e ti diciamo quanto rumore c&apos;è davvero — in numeri, non a sensazione.</p>
        <h2>Cosa include</h2>
        <ul>
          <li>Misura del tempo di riverbero in più punti della sala</li>
          <li>Misura del rumore di fondo</li>
          <li>Relazione semplice con i risultati e la proposta di intervento</li>
          <li>Preventivo chiaro: quanto riverbero toglieremo e quanto costa</li>
        </ul>
        <h2>Quanto costa</h2>
        <p><strong>100 €.</strong> Se poi procedi con i lavori, la cifra viene scalata dal preventivo: in pratica il rilievo non ti costa nulla.</p>
        <h2>Quanto dura</h2>
        <p>Circa un&apos;ora, in un orario concordato. Non devi chiudere il locale.</p>
      </article>
      <section aria-labelledby="form-rilievo" className="mt-10 max-w-2xl"><h2 id="form-rilievo" className="font-display text-2xl font-bold text-salvia-900">Prenota il rilievo</h2><div className="mt-4"><LeadForm sourcePage="rilievo-fonometrico" /></div></section>
      <CtaRilievo />
    </>
  );
}
