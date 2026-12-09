import { requireSession } from "@/lib/admin-guard";
import { getWorks } from "@/lib/content";
import ContentForm from "@/components/admin/ContentForm";

export const dynamic = "force-dynamic";

export default async function LavoriAdmin() {
  await requireSession(["AMMINISTRATORE", "REDATTORE"]);
  const works = await getWorks(true);
  const showingExamples = works.length > 0 && works.every((w) => w.example);
  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-salvia-900">Lavori realizzati</h1>
      <p className="mt-2 max-w-2xl text-feltro-700">
        Aggiungi casi studio con foto e misure prima/dopo. Dopo il salvataggio il lavoro compare qui sotto e nella pagina pubblica.
        {showingExamples && " I casi qui sotto sono esempi: sostituiscili con lavori reali."}
      </p>
      <ul className="mt-6 space-y-2">
        {works.map((w) => (
          <li key={w.slug} className="rounded-xl border border-feltro-200 bg-white px-4 py-3">
            <strong>{w.title}</strong>
            {w.example && <span className="ml-2 rounded bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-900">esempio</span>}
            <span className="block text-sm text-feltro-600">
              Riverbero: {typeof w.beforeRt === "number" ? `${w.beforeRt.toFixed(1)} s` : "—"} → {typeof w.afterRt === "number" ? `${w.afterRt.toFixed(1)} s` : "—"} · {w.city}
            </span>
            <a className="text-sm font-semibold text-salvia-700 underline" href={`/lavori/${w.slug}`} target="_blank" rel="noreferrer">
              {w.published === false ? "Anteprima ↗" : "Vedi la pagina ↗"}
            </a>
          </li>
        ))}
      </ul>
      <h2 className="mt-8 font-display text-xl font-bold text-salvia-900">Aggiungi un lavoro</h2>
      <div className="mt-3 max-w-2xl">
        <ContentForm entity="work" />
      </div>
    </div>
  );
}
