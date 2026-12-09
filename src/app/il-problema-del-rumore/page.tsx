import type { Metadata } from "next";
import { pageMeta, breadcrumbJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import CtaRilievo from "@/components/CtaRilievo";
import PlaceholderImage from "@/components/PlaceholderImage";

export const metadata: Metadata = pageMeta({
  title: "Il problema del rumore in sala | Alessio Acustica",
  description: "Sala rumorosa: clienti che non riescono a parlare, personale affaticato e recensioni negative. Ecco cosa succede e da cosa dipende.",
  path: "/il-problema-del-rumore",
});

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "" }, { name: "Il problema del rumore", path: "/il-problema-del-rumore" }])} />
      
      <article className="prose max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-salvia-600">Il problema</p>
        <h1 className="font-display text-4xl font-bold text-salvia-900">Una sala rumorosa fa perdere clienti</h1>
        <p>Il rumore in sala non è un dettaglio: è una delle prime cose che un cliente nota, anche se non sa spiegarla. Quando non si riesce a parlare, si alza la voce, si mangia in fretta e non si torna.</p>
        <PlaceholderImage label="Sala piena e rumorosa" />
        <h2>Cosa succede ai clienti</h2>
        <p>A sala piena il rumore cresce da solo: ogni voce si somma alle altre. Il cliente deve urlare per farsi sentire, si stanca e resta meno. La cena diventa un&apos;esperienza faticosa, non piacevole.</p>
        <h2>Cosa succede al personale</h2>
        <p>Chi lavora 8 ore in un ambiente rumoroso arriva stanco a fine turno. Prendere ordini diventa difficile, gli errori aumentano e il turnover cresce.</p>
        <h2>Cosa succede alle recensioni</h2>
        <p>Le recensioni negative parlano spesso di rumore: &ldquo;troppo rumoroso&rdquo;, &ldquo;non si riusciva a parlare&rdquo;. Ogni recensione così ne porta altre e abbassa la media del locale.</p>
        <h2>La causa è il riverbero, non il volume</h2>
        <p>Il problema raramente è la musica troppo alta: è il suono che rimbalza su pareti, soffitto e vetri. Si misura, si spiega e si risolve: <a className="text-salvia-700 underline" href="/comfort-acustico-e-riverbero">cos&apos;è il riverbero, in parole semplici</a>.</p>
      </article>
      
      <CtaRilievo />
    </>
  );
}
