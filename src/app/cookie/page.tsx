import type { Metadata } from "next";
import { pageMeta, breadcrumbJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import CtaRilievo from "@/components/CtaRilievo";
import PlaceholderImage from "@/components/PlaceholderImage";

export const metadata: Metadata = pageMeta({
  title: "Cookie policy | Alessio Acustica",
  description: "Quali cookie usiamo: solo tecnici, necessari al funzionamento del sito. Nessuna profilazione senza consenso.",
  path: "/cookie",
});

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "" }, { name: "Cookie", path: "/cookie" }])} />
      
      <article className="prose max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-salvia-600">Legale</p>
        <h1 className="font-display text-4xl font-bold text-salvia-900">Cookie policy</h1>
        <p>Questo sito usa solo <strong>cookie tecnici</strong>, necessari al funzionamento del sito e alla scelta che hai fatto sul banner cookie.</p>
        <h2>Cosa non usiamo</h2>
        <p>Nessun cookie di profilazione, nessuna pubblicità mirata e nessuno strumento di tracciamento di terze parti senza il tuo consenso esplicito.</p>
        <h2>Come cambiare scelta</h2>
        <p>Puoi cancellare la scelta dal tuo browser (cancellando i dati del sito) e il banner ricomparirà alla prossima visita.</p>
      </article>
      
      <CtaRilievo />
    </>
  );
}
