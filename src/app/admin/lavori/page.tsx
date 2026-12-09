import { requireSession } from "@/lib/admin-guard";
import { WORKS } from "@/lib/data";
import ContentForm from "@/components/admin/ContentForm";

export const dynamic = "force-dynamic";

export default async function LavoriAdmin() {
  await requireSession(["AMMINISTRATORE", "REDATTORE"]);
  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-salvia-900">Lavori realizzati</h1>
      <p className="mt-2 max-w-2xl text-feltro-700">
        Aggiungi casi studio con foto e misure prima/dopo. I casi qui sotto sono esempi: sostituiscili con lavori reali.
      </p>
      <ul className="mt-6 space-y-2">
        {WORKS.map((w) => (
          <li key={w.slug} className="rounded-xl border border-feltro-200 bg-white px-4 py-3">
            <strong>{w.title}</strong>
            <span className="block text-sm text-feltro-600">Riverbero: {w.beforeRt.toFixed(1)} s → {w.afterRt.toFixed(1)} s · {w.city}</span>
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
