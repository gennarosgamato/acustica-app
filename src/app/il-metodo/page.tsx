import type { Metadata } from "next";
import { pageMeta, breadcrumbJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import CtaRilievo from "@/components/CtaRilievo";
import PlaceholderImage from "@/components/PlaceholderImage";

export const metadata: Metadata = pageMeta({
  title: "Il metodo in 5 passi: misura, analisi, progetto, posa, verifica | Alessio Acustica",
  description: "Il nostro metodo: rilievo fonometrico, analisi, progetto su misura, posa senza chiudere il locale e verifica finale con misure prima e dopo.",
  path: "/il-metodo",
});

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "" }, { name: "Il metodo", path: "/il-metodo" }])} />
      
      <article className="prose max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-salvia-600">Il metodo</p>
        <h1 className="font-display text-4xl font-bold text-salvia-900">Il metodo in 5 passi</h1>
        <p>Niente interventi a occhio. Ogni lavoro segue gli stessi 5 passi, così sai sempre cosa succede e cosa aspettarti.</p>
        <ol className="list-none pl-0 space-y-4">
          <li className="rounded-xl border border-feltro-200 bg-white p-5"><strong>1. Misura.</strong> Rilievo fonometrico nel tuo locale: rumore e riverbero misurati con fonometro professionale. Dura circa un&apos;ora.</li>
          <li className="rounded-xl border border-feltro-200 bg-white p-5"><strong>2. Analisi.</strong> Leggiamo i dati e ti diciamo quanto riverbero c&apos;è da togliere e dove.</li>
          <li className="rounded-xl border border-feltro-200 bg-white p-5"><strong>3. Progetto.</strong> Disegniamo l&apos;intervento: pannelli, posizioni, materiali e preventivo chiaro.</li>
          <li className="rounded-xl border border-feltro-200 bg-white p-5"><strong>4. Posa.</strong> Installiamo in orari concordati, senza chiudere il locale.</li>
          <li className="rounded-xl border border-feltro-200 bg-white p-5"><strong>5. Verifica.</strong> Seconda misura dopo la posa: il risultato si vede in numeri, prima e dopo.</li>
        </ol>
        <p>Il rilievo costa 100 € e viene scalato dal preventivo se procedi con i lavori.</p>
      </article>
      
      <CtaRilievo />
    </>
  );
}
