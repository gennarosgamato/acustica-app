import type { Metadata } from "next";
import { pageMeta, breadcrumbJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import CtaRilievo from "@/components/CtaRilievo";
import PlaceholderImage from "@/components/PlaceholderImage";

export const metadata: Metadata = pageMeta({
  title: "Comfort acustico e riverbero, spiegati in parole semplici | Alessio Acustica",
  description: "Cos'è il riverbero, come si misura e quanto deve durare in un ristorante, in un bar o in un ufficio. Confronto prima e dopo l'intervento.",
  path: "/comfort-acustico-e-riverbero",
});

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "" }, { name: "Comfort acustico e riverbero", path: "/comfort-acustico-e-riverbero" }])} />
      
      <article className="prose max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-salvia-600">Comfort acustico</p>
        <h1 className="font-display text-4xl font-bold text-salvia-900">Comfort acustico e riverbero, in parole semplici</h1>
        <p>Il comfort acustico è quanto è facile parlare e ascoltare in un ambiente. Dipende soprattutto da una cosa: il <strong>riverbero</strong>.</p>
        <h2>Cos&apos;è il riverbero</h2>
        <p>Batti le mani in una stanza vuota: senti un&apos;eco. Quella è il riverbero: il suono che continua a rimbalzare tra pareti, soffitto e pavimento. In una sala con tavoli, vetri e pietra il riverbero è alto e ogni voce si somma alle altre.</p>
        <h2>Come si misura</h2>
        <p>Il tempo di riverbero si misura in secondi, con un fonometro. In un ristorante dovrebbe stare intorno a <strong>0,6–0,8 secondi</strong>: sopra 1 secondo parlare diventa faticoso, sotto 0,4 la sala sembra &ldquo;spenta&rdquo;.</p>
        <h2>Prima e dopo</h2>
        <ul>
          <li><strong>Prima:</strong> riverbero 1,5–1,8 s — si alza la voce, non ci si sente.</li>
          <li><strong>Dopo:</strong> riverbero 0,6–0,7 s — si parla a voce normale anche a sala piena.</li>
        </ul>
        <p>I pannelli fonoassorbenti assorbono parte del suono invece di rimandarlo indietro: meno rimbalzi, meno rumore. <a className="text-salvia-700 underline" href="/soluzioni/pannelli-a-soffitto">Vedi le soluzioni</a>.</p>
      </article>
      
      <CtaRilievo />
    </>
  );
}
