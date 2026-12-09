// Compositore di landing page per il pannello: sostituisce il vecchio campo
// JSON libero. Si sceglie il tipo di sezione, si compilano i campi, si
// riordinano e si rimuovono le sezioni; il salvataggio scrive il JSON
// `sections` nel formato canonico (vedi src/lib/content.ts) reso da
// src/components/LandingSections.tsx. Le sezioni di tipo sconosciuto
// (es. scritte a mano in JSON) vengono conservate così come sono.
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { LandingSection } from "@/lib/content";

export type LandingInitial = {
  slug: string;
  title: string;
  seoDescription: string | null;
  published: boolean;
  sections: LandingSection[];
};

type SectionType =
  | "hero"
  | "vantaggi"
  | "metodo"
  | "prima-dopo"
  | "galleria"
  | "recensioni"
  | "offerta"
  | "faq"
  | "form";

const SECTION_TYPES: { value: SectionType; label: string; hint: string }[] = [
  { value: "hero", label: "Hero (titolo + invito)", hint: "Titolo e sottotitolo in cima alla pagina." },
  { value: "vantaggi", label: "Vantaggi", hint: "Elenco di vantaggi, uno per riga." },
  { value: "metodo", label: "Metodo (passi)", hint: "I passi in ordine, uno per riga." },
  { value: "prima-dopo", label: "Prima / dopo", hint: "Misure del riverbero prima e dopo." },
  { value: "galleria", label: "Galleria", hint: "Una didascalia per foto, una per riga." },
  { value: "recensioni", label: "Recensioni", hint: "Una per riga: «Autore | Testo»." },
  { value: "offerta", label: "Offerta rilievo", hint: "Titolo e testo dell'offerta a 100 €." },
  { value: "faq", label: "FAQ", hint: "Una per riga: «Domanda | Risposta»." },
  { value: "form", label: "Modulo di richiesta", hint: "Il form di richiesta del rilievo." },
];

const KNOWN_TYPES = new Set(SECTION_TYPES.map((t) => t.value));

// Stato interno di una sezione nel compositore: i campi sono stringhe di
// comodo (le righe degli elenchi sono un testo, una voce per riga); il JSON
// vero viene costruito solo al salvataggio.
type Draft = {
  id: string;
  type: string;
  title: string;
  subtitle: string;
  text: string;
  lines: string;
  beforeRt: string;
  afterRt: string;
  raw: LandingSection | null;
};

let nextId = 1;
function newId() {
  return `s${Date.now()}-${nextId++}`;
}

function str(v: unknown): string {
  return typeof v === "string" ? v : "";
}

function linesOf(v: unknown): string {
  if (Array.isArray(v)) {
    return v
      .map((it) => {
        if (typeof it === "string") return it;
        if (it && typeof it === "object") {
          const o = it as Record<string, unknown>;
          if (str(o.author) && str(o.text)) return `${str(o.author)} | ${str(o.text)}`;
          if (str(o.q) && str(o.a)) return `${str(o.q)} | ${str(o.a)}`;
        }
        return "";
      })
      .filter(Boolean)
      .join("\n");
  }
  return str(v);
}

function fromSection(s: LandingSection): Draft {
  const base = {
    id: newId(),
    type: s.type,
    title: str(s.title),
    subtitle: str(s.subtitle),
    text: str(s.text),
    lines: "",
    beforeRt: "",
    afterRt: "",
    raw: null as LandingSection | null,
  };
  switch (s.type) {
    case "vantaggi":
    case "metodo":
    case "galleria":
      return { ...base, lines: linesOf(s.items) };
    case "recensioni":
    case "faq":
      return { ...base, lines: linesOf(s.items) };
    case "prima-dopo":
      return {
        ...base,
        beforeRt: s.beforeRt != null ? String(s.beforeRt) : "",
        afterRt: s.afterRt != null ? String(s.afterRt) : "",
      };
    default:
      // Tipo sconosciuto: lo conserviamo così com'è, senza editor.
      return KNOWN_TYPES.has(s.type as SectionType) ? base : { ...base, raw: s };
  }
}

function toSection(d: Draft): LandingSection {
  if (d.raw) return d.raw;
  const lines = d.lines
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
  switch (d.type) {
    case "hero":
      return { type: "hero", title: d.title, subtitle: d.subtitle, text: d.text || undefined };
    case "vantaggi":
    case "metodo":
    case "galleria":
      return { type: d.type, title: d.title, items: lines };
    case "recensioni":
      return {
        type: "recensioni",
        title: d.title,
        items: lines.map((l) => {
          const [author, ...rest] = l.split("|");
          return { author: author.trim() || "Cliente", text: rest.join("|").trim() };
        }),
      };
    case "offerta":
      return { type: "offerta", title: d.title, text: d.text };
    case "faq":
      return {
        type: "faq",
        title: d.title,
        items: lines.map((l) => {
          const [q, ...rest] = l.split("|");
          return { q: q.trim(), a: rest.join("|").trim() };
        }),
      };
    case "prima-dopo": {
      const before = d.beforeRt.trim() === "" ? null : Number(d.beforeRt);
      const after = d.afterRt.trim() === "" ? null : Number(d.afterRt);
      return { type: "prima-dopo", title: d.title, beforeRt: before, afterRt: after, text: d.text };
    }
    case "form":
      return { type: "form", title: d.title || undefined };
    default:
      return { type: d.type, title: d.title, text: d.text || undefined };
  }
}

const inputCls = "w-full rounded-lg border border-feltro-300 px-3 py-2";
const labelCls = "mb-1 block text-sm font-medium";

export default function LandingComposer({ initial }: { initial?: LandingInitial }) {
  const router = useRouter();
  const [slug, setSlug] = useState(initial?.slug ?? "");
  const [title, setTitle] = useState(initial?.title ?? "");
  const [seoDescription, setSeoDescription] = useState(initial?.seoDescription ?? "");
  const [published, setPublished] = useState(initial?.published ?? false);
  const [sections, setSections] = useState<Draft[]>(() => (initial?.sections ?? []).map(fromSection));
  const [addType, setAddType] = useState<SectionType>("hero");
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  function update(id: string, patch: Partial<Draft>) {
    setSections((list) => list.map((s) => (s.id === id ? { ...s, ...patch } : s)));
  }

  function move(id: string, dir: -1 | 1) {
    setSections((list) => {
      const idx = list.findIndex((s) => s.id === id);
      const j = idx + dir;
      if (idx < 0 || j < 0 || j >= list.length) return list;
      const next = [...list];
      [next[idx], next[j]] = [next[j], next[idx]];
      return next;
    });
  }

  function addSection() {
    setSections((list) => [
      ...list,
      { id: newId(), type: addType, title: "", subtitle: "", text: "", lines: "", beforeRt: "", afterRt: "", raw: null },
    ]);
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!slug.trim() || !title.trim()) {
      setMsg("Slug e titolo sono obbligatori.");
      return;
    }
    setBusy(true);
    setMsg("");
    const res = await fetch("/api/admin/content", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        entity: "landing",
        data: {
          slug: slug.trim(),
          title: title.trim(),
          seoDescription: seoDescription.trim() || undefined,
          sections: sections.map(toSection),
          published,
        },
      }),
    });
    const j = await res.json().catch(() => ({}));
    if (res.ok) {
      setMsg(
        published
          ? "Salvato e pubblicato. Versione registrata nello storico."
          : "Salvato come bozza. Versione registrata nello storico: usa Anteprima dall'elenco per vederla, poi ripubblica."
      );
      router.refresh();
    } else {
      setMsg(j.error ?? "Salvataggio non riuscito.");
    }
    setBusy(false);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-xl border border-feltro-200 bg-white p-5">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block">
          <span className={labelCls}>Slug (es. offerta-catania) *</span>
          <input value={slug} onChange={(e) => setSlug(e.target.value)} className={inputCls} />
        </label>
        <label className="block">
          <span className={labelCls}>Titolo *</span>
          <input value={title} onChange={(e) => setTitle(e.target.value)} className={inputCls} />
        </label>
      </div>
      <label className="block">
        <span className={labelCls}>Descrizione SEO</span>
        <textarea value={seoDescription} onChange={(e) => setSeoDescription(e.target.value)} rows={2} className={inputCls} />
      </label>
      <label className="block max-w-xs">
        <span className={labelCls}>Stato</span>
        <select value={published ? "true" : "false"} onChange={(e) => setPublished(e.target.value === "true")} className={`${inputCls} bg-white`}>
          <option value="false">Bozza — solo anteprima dal pannello</option>
          <option value="true">Pubblicata — visibile nel sito</option>
        </select>
      </label>

      <div>
        <h3 className="font-display text-lg font-bold text-salvia-900">Sezioni ({sections.length})</h3>
        {sections.length === 0 && (
          <p className="mt-1 text-sm text-feltro-600">Ancora nessuna sezione: aggiungine una qui sotto.</p>
        )}
        <div className="mt-3 space-y-3">
          {sections.map((s, idx) => {
            const typeInfo = SECTION_TYPES.find((t) => t.value === s.type);
            return (
              <div key={s.id} className="rounded-lg border border-feltro-300 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <strong className="text-salvia-900">
                    {idx + 1}. {typeInfo?.label ?? `Sezione “${s.type}”`}
                  </strong>
                  <span className="flex gap-1">
                    <button type="button" onClick={() => move(s.id, -1)} disabled={idx === 0} className="rounded border border-feltro-300 px-2 py-1 text-xs disabled:opacity-40" aria-label="Sposta su">↑ Su</button>
                    <button type="button" onClick={() => move(s.id, 1)} disabled={idx === sections.length - 1} className="rounded border border-feltro-300 px-2 py-1 text-xs disabled:opacity-40" aria-label="Sposta giù">↓ Giù</button>
                    <button type="button" onClick={() => setSections((list) => list.filter((x) => x.id !== s.id))} className="rounded border border-red-300 px-2 py-1 text-xs text-red-700" aria-label="Elimina sezione">Elimina</button>
                  </span>
                </div>
                {s.raw ? (
                  <p className="mt-2 text-sm text-feltro-600">
                    Sezione di tipo “{s.type}” non modificabile dal compositore: viene conservata così com&apos;è.
                  </p>
                ) : (
                  <div className="mt-3 space-y-3">
                    {s.type !== "form" && (
                      <label className="block">
                        <span className={labelCls}>Titolo della sezione</span>
                        <input value={s.title} onChange={(e) => update(s.id, { title: e.target.value })} className={inputCls} />
                      </label>
                    )}
                    {s.type === "hero" && (
                      <label className="block">
                        <span className={labelCls}>Sottotitolo</span>
                        <textarea value={s.subtitle} onChange={(e) => update(s.id, { subtitle: e.target.value })} rows={2} className={inputCls} />
                      </label>
                    )}
                    {(s.type === "vantaggi" || s.type === "metodo" || s.type === "galleria") && (
                      <label className="block">
                        <span className={labelCls}>{s.type === "galleria" ? "Didascalie (una per riga)" : s.type === "metodo" ? "Passi (uno per riga, in ordine)" : "Voci (una per riga)"}</span>
                        <textarea value={s.lines} onChange={(e) => update(s.id, { lines: e.target.value })} rows={3} className={inputCls} />
                      </label>
                    )}
                    {s.type === "recensioni" && (
                      <label className="block">
                        <span className={labelCls}>Recensioni (una per riga: Autore | Testo)</span>
                        <textarea value={s.lines} onChange={(e) => update(s.id, { lines: e.target.value })} rows={3} className={inputCls} />
                      </label>
                    )}
                    {s.type === "faq" && (
                      <label className="block">
                        <span className={labelCls}>Domande e risposte (una per riga: Domanda | Risposta)</span>
                        <textarea value={s.lines} onChange={(e) => update(s.id, { lines: e.target.value })} rows={3} className={inputCls} />
                      </label>
                    )}
                    {s.type === "prima-dopo" && (
                      <>
                        <div className="grid grid-cols-2 gap-3">
                          <label className="block">
                            <span className={labelCls}>Riverbero prima (s)</span>
                            <input value={s.beforeRt} onChange={(e) => update(s.id, { beforeRt: e.target.value })} inputMode="decimal" className={inputCls} />
                          </label>
                          <label className="block">
                            <span className={labelCls}>Riverbero dopo (s)</span>
                            <input value={s.afterRt} onChange={(e) => update(s.id, { afterRt: e.target.value })} inputMode="decimal" className={inputCls} />
                          </label>
                        </div>
                        <label className="block">
                          <span className={labelCls}>Testo</span>
                          <textarea value={s.text} onChange={(e) => update(s.id, { text: e.target.value })} rows={2} className={inputCls} />
                        </label>
                      </>
                    )}
                    {s.type === "offerta" && (
                      <label className="block">
                        <span className={labelCls}>Testo dell&apos;offerta</span>
                        <textarea value={s.text} onChange={(e) => update(s.id, { text: e.target.value })} rows={2} className={inputCls} placeholder="Se vuoto viene usato il testo standard del rilievo a 100 €." />
                      </label>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <select value={addType} onChange={(e) => setAddType(e.target.value as SectionType)} className="rounded-lg border border-feltro-300 bg-white px-3 py-2" aria-label="Tipo di sezione da aggiungere">
            {SECTION_TYPES.map((t) => (
              <option key={t.value} value={t.value}>{t.label}</option>
            ))}
          </select>
          <button type="button" onClick={addSection} className="rounded-lg border border-salvia-700 px-4 py-2 text-sm font-semibold text-salvia-800 hover:bg-salvia-50">
            + Aggiungi sezione
          </button>
          <span className="text-xs text-feltro-600">{SECTION_TYPES.find((t) => t.value === addType)?.hint}</span>
        </div>
      </div>

      {msg && <p className="text-sm text-salvia-800" role="status">{msg}</p>}
      <button type="submit" disabled={busy} className="rounded-lg bg-salvia-700 px-5 py-2.5 font-semibold text-white hover:bg-salvia-800 disabled:opacity-60">
        {busy ? "Salvataggio…" : "Salva landing (crea una versione)"}
      </button>
    </form>
  );
}
