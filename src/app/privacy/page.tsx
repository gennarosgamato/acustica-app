import type { Metadata } from "next";
import { pageMeta, breadcrumbJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import CtaRilievo from "@/components/CtaRilievo";
import PlaceholderImage from "@/components/PlaceholderImage";

export const metadata: Metadata = pageMeta({
  title: "Privacy policy | Alessio Acustica",
  description: "Informativa privacy: quali dati raccogliamo dal modulo di contatto, perché e per quanto li conserviamo.",
  path: "/privacy",
});

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "" }, { name: "Privacy", path: "/privacy" }])} />
      
      <article className="prose max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-salvia-600">Legale</p>
        <h1 className="font-display text-4xl font-bold text-salvia-900">Privacy policy</h1>
        <p><strong>Titolare del trattamento:</strong> Alessio Acustica (dati completi da inserire con la ragione sociale definitiva). Contatti: info@alessioacustica.it.</p>
        <h2>Quali dati raccogliamo</h2>
        <p>Dal modulo di richiesta: nome, telefono, email, tipo di locale, metratura, problema descritto e allegati (planimetria o foto). Li usiamo solo per ricontattarti e preparare il preventivo.</p>
        <h2>Per quanto li conserviamo</h2>
        <p>Conserviamo le richieste per il tempo necessario a gestirle e per gli obblighi di legge. Puoi chiederne la cancellazione in qualsiasi momento scrivendo a info@alessioacustica.it.</p>
        <h2>I tuoi diritti</h2>
        <p>Hai diritto di accedere ai tuoi dati, rettificarli, cancellarli, limitarne il trattamento e opporti. Puoi anche proporre reclamo al Garante per la protezione dei dati personali.</p>
        <h2>Dove sono i dati</h2>
        <p>I dati sono ospitati su server in Unione Europea. Non vendiamo i tuoi dati a nessuno e non usiamo CAPTCHA a immagini: il form è protetto con honeypot e limitazione delle richieste.</p>
      </article>
      
      <CtaRilievo />
    </>
  );
}
