import { requireSession } from "@/lib/admin-guard";
import { FAQS, REVIEWS, ZONES } from "@/lib/data";
import ContentForm from "@/components/admin/ContentForm";

export const dynamic = "force-dynamic";

export default async function FaqAdmin() {
  await requireSession(["AMMINISTRATORE", "REDATTORE"]);
  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-salvia-900">FAQ, recensioni e zone</h1>
      <p className="mt-2 text-feltro-700">Aggiungi, modifica e riordina. Le recensioni devono essere reali e verificabili.</p>
      <h2 className="mt-8 font-display text-xl font-bold text-salvia-900">FAQ ({FAQS.length})</h2>
      <ul className="mt-3 space-y-2">
        {FAQS.map((f) => (
          <li key={f.q} className="rounded-xl border border-feltro-200 bg-white px-4 py-3"><strong>{f.q}</strong><span className="block text-sm text-feltro-600">{f.a}</span></li>
        ))}
      </ul>
      <h2 className="mt-8 font-display text-xl font-bold text-salvia-900">Recensioni di esempio ({REVIEWS.length})</h2>
      <ul className="mt-3 space-y-2">
        {REVIEWS.map((r) => (
          <li key={r.author} className="rounded-xl border border-feltro-200 bg-white px-4 py-3"><strong>{r.author}</strong> — {r.text}</li>
        ))}
      </ul>
      <h2 className="mt-8 font-display text-xl font-bold text-salvia-900">Zone servite ({ZONES.length})</h2>
      <ul className="mt-3 space-y-2">
        {ZONES.map((z) => (
          <li key={z.slug} className="rounded-xl border border-feltro-200 bg-white px-4 py-3"><strong>{z.city}</strong> — {z.text}</li>
        ))}
      </ul>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        <div><h3 className="font-display text-lg font-bold text-salvia-900">Nuova FAQ</h3><div className="mt-2"><ContentForm entity="faq" /></div></div>
        <div><h3 className="font-display text-lg font-bold text-salvia-900">Nuova recensione</h3><div className="mt-2"><ContentForm entity="review" /></div></div>
        <div><h3 className="font-display text-lg font-bold text-salvia-900">Nuova zona</h3><div className="mt-2"><ContentForm entity="zone" /></div></div>
      </div>
    </div>
  );
}
