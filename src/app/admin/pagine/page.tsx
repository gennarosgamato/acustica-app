import { requireSession } from "@/lib/admin-guard";
import { getPages, getLandings } from "@/lib/content";
import ContentForm from "@/components/admin/ContentForm";
import LandingAdmin from "@/components/admin/LandingAdmin";

export const dynamic = "force-dynamic";

const PAGES = [
  { slug: "", title: "Home", path: "/" },
  { slug: "il-problema-del-rumore", title: "Il problema del rumore", path: "/il-problema-del-rumore" },
  { slug: "comfort-acustico-e-riverbero", title: "Comfort acustico e riverbero", path: "/comfort-acustico-e-riverbero" },
  { slug: "il-metodo", title: "Il metodo", path: "/il-metodo" },
  { slug: "rilievo-fonometrico", title: "Rilievo fonometrico", path: "/rilievo-fonometrico" },
  { slug: "lavori", title: "Lavori realizzati", path: "/lavori" },
  { slug: "zone", title: "Zone servite", path: "/zone" },
  { slug: "chi-siamo", title: "Chi siamo", path: "/chi-siamo" },
  { slug: "blog", title: "Blog", path: "/blog" },
  { slug: "faq", title: "Domande frequenti", path: "/faq" },
  { slug: "contatti", title: "Contatti e preventivo", path: "/contatti" },
];

export default async function PaginePage() {
  await requireSession(["AMMINISTRATORE", "REDATTORE"]);
  const dbPages = await getPages();
  const landings = await getLandings();
  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-salvia-900">Pagine e landing</h1>
      <p className="mt-2 max-w-2xl text-feltro-700">
        Modifica testi, foto, sezioni e dati SEO delle pagine. Ogni salvataggio crea una versione nello storico.
        Le landing si compongono con sezioni già pronte: hero, vantaggi, metodo, prima/dopo, galleria, recensioni, offerta, FAQ, form.
      </p>
      <h2 className="mt-8 font-display text-xl font-bold text-salvia-900">Pagine del sito</h2>
      <ul className="mt-3 space-y-2">
        {PAGES.map((p) => (
          <li key={p.slug} className="flex items-center justify-between rounded-xl border border-feltro-200 bg-white px-4 py-3">
            <span className="font-medium">{p.title}</span>
            <a className="text-sm font-semibold text-salvia-700 underline" href={p.path} target="_blank" rel="noreferrer">Vedi la pagina ↗</a>
          </li>
        ))}
      </ul>
      <h2 className="mt-8 font-display text-xl font-bold text-salvia-900">Pagine create nel CMS ({dbPages.length})</h2>
      {dbPages.length === 0 ? (
        <p className="mt-2 text-sm text-feltro-700">Nessuna pagina creata dal pannello: i contenuti qui sotto sono quelli salvati nel database.</p>
      ) : (
        <ul className="mt-3 space-y-2">
          {dbPages.map((p) => (
            <li key={p.slug} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-feltro-200 bg-white px-4 py-3">
              <span>
                <strong>{p.title}</strong>
                <span className="block text-sm text-feltro-600">/{p.slug} · {p.published ? "pubblicata" : "bozza"}</span>
              </span>
              <a className="text-sm font-semibold text-salvia-700 underline" href={`/${p.slug}`} target="_blank" rel="noreferrer">
                {p.published ? "Vedi la pagina ↗" : "Anteprima ↗"}
              </a>
            </li>
          ))}
        </ul>
      )}
      <p className="mt-2 text-sm text-feltro-700">
        Le pagine pubblicate sono pubbliche al loro indirizzo (es. /nome-pagina). Per l&apos;anteprima: salva la pagina come
        Bozza con il campo “Stato” del form qui sotto, aprila con “Anteprima ↗” e poi ripubblicala scegliendo “Pubblicata”.
        Le pagine fisse del sito (Home, Metodo, Lavori, Blog…) restano quelle con il loro layout.
      </p>
      <h2 className="mt-8 font-display text-xl font-bold text-salvia-900">Crea o modifica una pagina</h2>
      <div className="mt-3 max-w-2xl">
        <ContentForm entity="page" />
      </div>
      <h2 className="mt-8 font-display text-xl font-bold text-salvia-900">Landing create nel CMS ({landings.length})</h2>
      <p className="mt-2 max-w-2xl text-sm text-feltro-700">
        Le landing si compongono con il compositore: scegli le sezioni, compilale e riordinale.
        Una landing non pubblicata (bozza) si vede solo con “Anteprima ↗” da chi è collegato al pannello;
        una volta pubblicata è aperta a tutti a /landing/nome-landing ed entra nella sitemap.
      </p>
      <div className="mt-3">
        <LandingAdmin landings={landings} />
      </div>
    </div>
  );
}
