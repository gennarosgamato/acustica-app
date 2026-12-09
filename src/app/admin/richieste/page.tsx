import { requireSession } from "@/lib/admin-guard";
import LeadsTable from "@/components/admin/LeadsTable";

export const dynamic = "force-dynamic";

export default async function RichiestePage() {
  await requireSession();
  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-salvia-900">Richieste dal form</h1>
      <p className="mt-2 max-w-2xl text-feltro-700">
        Tutte le richieste con dati, pagina di provenienza e stato. Stati: Nuova, Contattato, Sopralluogo fissato, Preventivo inviato, Acquisita, Persa.
        Puoi filtrare, cercare, aggiungere note interne, scaricare gli allegati ed esportare in CSV o Excel. Le nuove richieste arrivano anche via email quando le notifiche sono configurate.
      </p>
      <div className="mt-6">
        <LeadsTable />
      </div>
    </div>
  );
}
