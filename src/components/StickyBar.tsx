import { getSite } from "@/lib/content";

// Barra sempre visibile su mobile: Chiama, WhatsApp, Richiedi il rilievo.
export default async function StickyBar() {
  const site = await getSite();
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-3 border-t border-feltro-300 bg-white shadow-[0_-2px_12px_rgba(0,0,0,0.08)] md:hidden" role="navigation" aria-label="Azioni rapide">
      <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="flex flex-col items-center gap-0.5 py-2.5 text-xs font-semibold text-salvia-800">
        <span aria-hidden="true">📞</span> Chiama
      </a>
      <a href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Buongiorno, vorrei un rilievo fonometrico per il mio locale.")}`} className="flex flex-col items-center gap-0.5 border-x border-feltro-200 py-2.5 text-xs font-semibold text-salvia-800">
        <span aria-hidden="true">💬</span> WhatsApp
      </a>
      <a href="/contatti" className="flex flex-col items-center gap-0.5 bg-salvia-700 py-2.5 text-xs font-semibold text-white">
        <span aria-hidden="true">📋</span> Richiedi il rilievo
      </a>
    </div>
  );
}
