import { requireSession } from "@/lib/admin-guard";
import { getSite } from "@/lib/content";
import ContentForm from "@/components/admin/ContentForm";

export const dynamic = "force-dynamic";

export default async function ImpostazioniPage() {
  await requireSession(["AMMINISTRATORE"]);
  const site = await getSite();
  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-salvia-900">Impostazioni</h1>
      <p className="mt-2 max-w-2xl text-feltro-700">
        I dati aziendali si cambiano in un solo punto e si aggiornano ovunque nel sito: telefono, WhatsApp, email, indirizzo, orari e social.
        Questi sono i valori attuali salvati.
      </p>
      <div className="mt-6 max-w-2xl rounded-xl border border-feltro-200 bg-white p-5">
        <dl className="space-y-2 text-sm">
          <div><dt className="font-semibold">Telefono</dt><dd>{site.phone}</dd></div>
          <div><dt className="font-semibold">WhatsApp</dt><dd>{site.whatsapp}</dd></div>
          <div><dt className="font-semibold">Email</dt><dd>{site.email}</dd></div>
          <div><dt className="font-semibold">Indirizzo</dt><dd>{site.address}</dd></div>
          <div><dt className="font-semibold">Orari</dt><dd>{site.hours}</dd></div>
          <div><dt className="font-semibold">Nome sito</dt><dd>{site.name}</dd></div>
          <div><dt className="font-semibold">URL sito</dt><dd>{site.url}</dd></div>
        </dl>
      </div>
      <h2 className="mt-8 font-display text-xl font-bold text-salvia-900">Modifica i dati aziendali</h2>
      <div className="mt-3 max-w-2xl">
        <ContentForm entity="settings" />
      </div>
      <h2 className="mt-8 font-display text-xl font-bold text-salvia-900">Utenti e ruoli</h2>
      <p className="mt-2 max-w-2xl text-sm text-feltro-700">
        Amministratore: tutto. Redattore: pagine, landing, blog, strumenti AI. Commerciale: solo richieste dal form.
        Gli utenti si gestiscono nel database (tabella User) o con <code>npm run prisma:seed</code> per i tre account demo.
      </p>
    </div>
  );
}
