import type { Metadata } from "next";
import { pageMeta, breadcrumbJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import CtaRilievo from "@/components/CtaRilievo";
import PlaceholderImage from "@/components/PlaceholderImage";

export const metadata: Metadata = pageMeta({
  title: "Chi siamo | Alessio Acustica",
  description: "Chi siamo: tecnici del comfort acustico per ristoranti, bar, uffici e hotel. Misuriamo, progettiamo, installiamo e verifichiamo.",
  path: "/chi-siamo",
});

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "" }, { name: "Chi siamo", path: "/chi-siamo" }])} />
      
      <article className="prose max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-salvia-600">Chi siamo</p>
        <h1 className="font-display text-4xl font-bold text-salvia-900">Chi siamo</h1>
        <p>Alessio Acustica nasce per un problema semplice: troppe sale belle sono rumorose. Lavoriamo con ristoranti, bar, uffici e hotel per renderle confortevoli, con misure e numeri — non con promesse.</p>
        <h2>Come lavoriamo</h2>
        <p>Prima misuriamo, poi progettiamo. Ogni intervento parte da un rilievo fonometrico e finisce con una verifica: se il risultato non è quello promesso, lo sai prima di iniziare.</p>
        <h2>Il nome è provvisorio</h2>
        <p>&ldquo;Alessio Acustica&rdquo; è il nome di lavoro del progetto: logo, dominio e testi si adatteranno al nome definitivo del cliente.</p>
        <h2>Competenze</h2>
        <ul>
          <li>Rilievi fonometrici e analisi del riverbero</li>
          <li>Progettazione di pannelli fonoassorbenti su misura</li>
          <li>Installazione senza chiusura del locale</li>
          <li>Verifica finale con misure prima e dopo</li>
        </ul>
        <p className="text-sm text-feltro-600">Certificazioni e curriculum del team: da completare con i dati reali del cliente.</p>
      </article>
      
      <CtaRilievo />
    </>
  );
}
