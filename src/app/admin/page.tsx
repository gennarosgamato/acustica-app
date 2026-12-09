import { requireSession } from "@/lib/admin-guard";
import { getPrisma } from "@/lib/prisma";
import { getWorks, getPosts, getFaqs, getZones } from "@/lib/content";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const session = await requireSession();
  const prisma = getPrisma();
  let leadsTotal = 0;
  let leadsNew = 0;
  if (prisma) {
    try {
      leadsTotal = await prisma.lead.count();
      leadsNew = await prisma.lead.count({ where: { status: "NUOVA" } });
    } catch {
      leadsTotal = 0;
    }
  }
  const [works, posts, faqs, zones] = await Promise.all([
    getWorks(),
    getPosts(),
    getFaqs(),
    getZones(),
  ]);
  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-salvia-900">Dashboard</h1>
      <p className="mt-2 text-feltro-700">Benvenuto, {session.name} ({session.role}).</p>
      {!prisma && (
        <p className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          Database non configurato: il sito mostra i contenuti di default e le richieste vengono salvate nel fallback locale.
          Per attivare il CMS completo collega PostgreSQL come descritto nel README.
        </p>
      )}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Richieste totali", value: String(leadsTotal) },
          { label: "Richieste nuove", value: String(leadsNew) },
          { label: "Articoli del blog", value: String(posts.length) },
          { label: "Lavori pubblicati", value: String(works.length) },
        ].map((c) => (
          <div key={c.label} className="rounded-xl border border-feltro-200 bg-white p-5">
            <p className="text-sm text-feltro-600">{c.label}</p>
            <p className="mt-1 font-display text-3xl font-bold text-salvia-900">{c.value}</p>
          </div>
        ))}
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <section className="rounded-xl border border-feltro-200 bg-white p-5">
          <h2 className="font-display text-xl font-bold text-salvia-900">Cosa fare ora</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-feltro-700">
            <li>Controlla le <a className="font-semibold text-salvia-700 underline" href="/admin/richieste">richieste dal form</a> e aggiorna lo stato.</li>
            <li>Sostituisci i casi studio di esempio in <a className="font-semibold text-salvia-700 underline" href="/admin/lavori">Lavori</a> con lavori reali.</li>
            <li>Scrivi un articolo con gli <a className="font-semibold text-salvia-700 underline" href="/admin/ai">Strumenti AI</a> (sempre come bozza).</li>
            <li>Verifica FAQ ({faqs.length}), recensioni e zone ({zones.length}) in <a className="font-semibold text-salvia-700 underline" href="/admin/faq">FAQ e zone</a>.</li>
          </ul>
        </section>
        <section className="rounded-xl border border-feltro-200 bg-white p-5">
          <h2 className="font-display text-xl font-bold text-salvia-900">Promemoria qualità</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-feltro-700">
            <li>Ogni pagina e landing creata qui nasce già con titolo, descrizione e dati strutturati.</li>
            <li>Usa solo foto reali dei lavori: niente foto stock.</li>
            <li>Gli articoli AI sono bozze: rivedili sempre prima di pubblicare.</li>
          </ul>
        </section>
      </div>
    </div>
  );
}
