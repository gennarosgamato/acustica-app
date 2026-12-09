import { getSite } from "@/lib/content";

export default async function CtaRilievo() {
  const site = await getSite();
  return (
    <section aria-labelledby="cta-rilievo" className="mt-12 rounded-2xl bg-salvia-800 p-6 text-white md:p-8">
      <h2 id="cta-rilievo" className="font-display text-2xl font-bold md:text-3xl">
        Il primo passo? Misurare.
      </h2>
      <p className="mt-3 max-w-2xl leading-relaxed text-feltro-100">
        Il rilievo fonometrico costa <strong>100 €</strong> e la cifra viene scalata dal preventivo se procedi con i lavori.
        In un&apos;ora sai quanto rumore c&apos;è davvero nella tua sala — e cosa serve per toglierlo.
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        <a href="/contatti" className="rounded-lg bg-white px-5 py-3 font-semibold text-salvia-900 hover:bg-feltro-100">
          Richiedi il rilievo
        </a>
        <a href={`https://wa.me/${site.whatsapp}`} className="rounded-lg border border-white px-5 py-3 font-semibold text-white hover:bg-salvia-700">
          Scrivici su WhatsApp
        </a>
        <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="rounded-lg border border-white px-5 py-3 font-semibold text-white hover:bg-salvia-700">
          Chiama {site.phone}
        </a>
      </div>
      <p className="mt-3 text-sm text-feltro-200">Risposta entro 1 giorno lavorativo.</p>
    </section>
  );
}
