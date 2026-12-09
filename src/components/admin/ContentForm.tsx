"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

// Solo pagine, landing e articoli hanno uno storico versioni (tabella Revision).
const VERSIONED = ["page", "landing", "post"];

const FIELDS: Record<string, { name: string; label: string; textarea?: boolean }[]> = {
  page: [
    { name: "slug", label: "Slug (es. chi-siamo)" },
    { name: "title", label: "Titolo" },
    { name: "seoTitle", label: "Titolo SEO" },
    { name: "seoDescription", label: "Descrizione SEO", textarea: true },
  ],
  landing: [
    { name: "slug", label: "Slug (es. offerta-catania)" },
    { name: "title", label: "Titolo" },
    { name: "seoDescription", label: "Descrizione SEO", textarea: true },
    { name: "sections", label: "Sezioni JSON (es. [{\"type\":\"hero\"},{\"type\":\"form\"}])", textarea: true },
  ],
  post: [
    { name: "slug", label: "Slug" },
    { name: "title", label: "Titolo" },
    { name: "excerpt", label: "Estratto", textarea: true },
    { name: "body", label: "Testo dell'articolo", textarea: true },
    { name: "seoTitle", label: "Titolo SEO" },
  ],
  work: [
    { name: "slug", label: "Slug" },
    { name: "title", label: "Titolo del caso" },
    { name: "sector", label: "Settore" },
    { name: "city", label: "Città" },
    { name: "beforeRt", label: "Riverbero prima (secondi)" },
    { name: "afterRt", label: "Riverbero dopo (secondi)" },
    { name: "summary", label: "Riassunto", textarea: true },
  ],
  faq: [
    { name: "question", label: "Domanda" },
    { name: "answer", label: "Risposta", textarea: true },
    { name: "page", label: "Pagina (es. generale)" },
  ],
  review: [
    { name: "author", label: "Autore" },
    { name: "business", label: "Locale / azienda" },
    { name: "text", label: "Testo", textarea: true },
    { name: "rating", label: "Valutazione (1-5)" },
  ],
  zone: [
    { name: "city", label: "Città" },
    { name: "slug", label: "Slug" },
    { name: "text", label: "Testo della pagina", textarea: true },
  ],
  settings: [
    { name: "phone", label: "Telefono" },
    { name: "whatsapp", label: "WhatsApp (es. 393330000000)" },
    { name: "email", label: "Email" },
    { name: "address", label: "Indirizzo" },
    { name: "hours", label: "Orari" },
  ],
};

export default function ContentForm({ entity }: { entity: string }) {
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const router = useRouter();
  const fields = FIELDS[entity] ?? FIELDS.page;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setMsg("");
    const form = new FormData(e.currentTarget);
    const data: Record<string, unknown> = {};
    for (const f of fields) {
      const v = form.get(f.name);
      if (v !== null && v !== "") data[f.name] = v;
    }
    if (entity === "landing" && typeof data.sections === "string") {
      try {
        data.sections = JSON.parse(data.sections as string);
      } catch {
        setMsg("Sezioni JSON non valide.");
        setBusy(false);
        return;
      }
    }
    if (entity === "work") {
      if (data.beforeRt) data.beforeRt = Number(data.beforeRt);
      if (data.afterRt) data.afterRt = Number(data.afterRt);
    }
    const res = await fetch("/api/admin/content", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entity, data }),
    });
    const j = await res.json().catch(() => ({}));
    if (res.ok) {
      setMsg(VERSIONED.includes(entity) ? "Salvato. Versione registrata nello storico." : "Salvato.");
      // Aggiorna la lista nella pagina senza ricaricare a mano.
      router.refresh();
    } else {
      setMsg(j.error ?? "Salvataggio non riuscito.");
    }
    setBusy(false);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3 rounded-xl border border-feltro-200 bg-white p-5">
      {fields.map((f) =>
        f.textarea ? (
          <label key={f.name} className="block">
            <span className="mb-1 block text-sm font-medium">{f.label}</span>
            <textarea name={f.name} rows={3} className="w-full rounded-lg border border-feltro-300 px-3 py-2" />
          </label>
        ) : (
          <label key={f.name} className="block">
            <span className="mb-1 block text-sm font-medium">{f.label}</span>
            <input name={f.name} className="w-full rounded-lg border border-feltro-300 px-3 py-2" />
          </label>
        )
      )}
      {msg && <p className="text-sm text-salvia-800" role="status">{msg}</p>}
      <button type="submit" disabled={busy} className="rounded-lg bg-salvia-700 px-5 py-2.5 font-semibold text-white hover:bg-salvia-800 disabled:opacity-60">
        {busy ? "Salvataggio…" : VERSIONED.includes(entity) ? "Salva (crea una versione)" : "Salva"}
      </button>
    </form>
  );
}
