// Elenco delle landing create nel CMS con modifica (compositore), anteprima
// e eliminazione. La modifica apre il compositore precompilato con i dati
// salvati; la creazione apre lo stesso compositore vuoto.
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import LandingComposer, { type LandingInitial } from "./LandingComposer";

export default function LandingAdmin({ landings }: { landings: LandingInitial[] }) {
  const router = useRouter();
  const [editing, setEditing] = useState<string | null>(null);
  const [msg, setMsg] = useState("");
  const [busyDelete, setBusyDelete] = useState<string | null>(null);

  async function removeLanding(slug: string) {
    if (!window.confirm(`Eliminare la landing /landing/${slug}? L'operazione non si può annullare.`)) return;
    setBusyDelete(slug);
    setMsg("");
    const res = await fetch("/api/admin/content", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entity: "landing", slug }),
    });
    const j = await res.json().catch(() => ({}));
    if (res.ok) {
      setMsg("Landing eliminata.");
      setEditing(null);
      router.refresh();
    } else {
      setMsg(j.error ?? "Eliminazione non riuscita.");
    }
    setBusyDelete(null);
  }

  const editingLanding = editing && editing !== "nuova" ? landings.find((l) => l.slug === editing) : undefined;

  return (
    <div>
      {landings.length === 0 ? (
        <p className="mt-2 text-sm text-feltro-700">Nessuna landing creata dal pannello.</p>
      ) : (
        <ul className="mt-3 space-y-2">
          {landings.map((l) => (
            <li key={l.slug} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-feltro-200 bg-white px-4 py-3">
              <span>
                <strong>{l.title}</strong>
                <span className="block text-sm text-feltro-600">/landing/{l.slug} · {l.published ? "pubblicata" : "bozza"} · {l.sections.length} sezioni</span>
              </span>
              <span className="flex flex-wrap items-center gap-3">
                <a
                  className="text-sm font-semibold text-salvia-700 underline"
                  href={`/landing/${l.slug}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  {l.published ? "Vedi la pagina ↗" : "Anteprima ↗"}
                </a>
                <button
                  type="button"
                  onClick={() => setEditing(editing === l.slug ? null : l.slug)}
                  className="rounded-lg border border-feltro-300 px-3 py-1.5 text-sm font-semibold text-salvia-800 hover:bg-salvia-50"
                >
                  {editing === l.slug ? "Chiudi" : "Modifica"}
                </button>
                <button
                  type="button"
                  onClick={() => removeLanding(l.slug)}
                  disabled={busyDelete === l.slug}
                  className="rounded-lg border border-red-300 px-3 py-1.5 text-sm font-semibold text-red-700 hover:bg-red-50 disabled:opacity-60"
                >
                  Elimina
                </button>
              </span>
            </li>
          ))}
        </ul>
      )}

      {msg && <p className="mt-3 text-sm text-salvia-800" role="status">{msg}</p>}

      <div className="mt-4">
        <button
          type="button"
          onClick={() => setEditing(editing === "nuova" ? null : "nuova")}
          className="rounded-lg bg-salvia-700 px-5 py-2.5 font-semibold text-white hover:bg-salvia-800"
        >
          {editing === "nuova" ? "Chiudi il compositore" : "+ Crea una landing"}
        </button>
      </div>

      {editing && (
        <div className="mt-4">
          {editing === "nuova" ? (
            <LandingComposer key="nuova" />
          ) : editingLanding ? (
            <LandingComposer key={editingLanding.slug} initial={editingLanding} />
          ) : null}
        </div>
      )}
    </div>
  );
}
