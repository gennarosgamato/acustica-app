"use client";

import { useState } from "react";

export default function AiTools() {
  const [article, setArticle] = useState<unknown>(null);
  const [analysis, setAnalysis] = useState<unknown>(null);
  const [report, setReport] = useState<unknown>(null);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");

  async function post(url: string, body: unknown, key: string, setter: (v: unknown) => void) {
    setBusy(key);
    setError("");
    const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const j = await res.json().catch(() => ({}));
    if (!res.ok) setError(j.error ?? "Errore.");
    else setter(j);
    setBusy("");
  }

  return (
    <div className="space-y-8">
      <section className="rounded-xl border border-feltro-200 bg-white p-5">
        <h2 className="font-display text-xl font-bold text-salvia-900">Crea articolo</h2>
        <p className="mt-1 text-sm text-feltro-700">Da argomento e parola chiave: bozza completa con testo, FAQ, titolo e descrizione SEO, alt testi. Mai pubblicata in automatico.</p>
        <form
          className="mt-4 flex flex-wrap gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            post("/api/ai/generate-article", { topic: f.get("topic"), keyword: f.get("keyword") }, "article", setArticle);
          }}
        >
          <input name="topic" required placeholder="Argomento (es. riverbero in pizzeria)" className="min-w-64 flex-1 rounded-lg border border-feltro-300 px-3 py-2" />
          <input name="keyword" required placeholder="Parola chiave (es. riverbero pizzeria)" className="min-w-64 flex-1 rounded-lg border border-feltro-300 px-3 py-2" />
          <button className="rounded-lg bg-salvia-700 px-5 py-2.5 font-semibold text-white hover:bg-salvia-800 disabled:opacity-60" disabled={busy === "article"}>
            {busy === "article" ? "Generazione…" : "Crea la bozza"}
          </button>
        </form>
        {article ? <pre className="mt-4 overflow-auto rounded-lg bg-feltro-100 p-4 text-xs">{JSON.stringify(article, null, 2)}</pre> : null}
      </section>

      <section className="rounded-xl border border-feltro-200 bg-white p-5">
        <h2 className="font-display text-xl font-bold text-salvia-900">Analizza pagina</h2>
        <p className="mt-1 text-sm text-feltro-700">Lista di miglioramenti in ordine di priorità. Si applicano solo come bozza.</p>
        <form
          className="mt-4 space-y-3"
          onSubmit={(e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            post("/api/ai/analyze-page", { title: f.get("title"), text: f.get("text") }, "analyze", setAnalysis);
          }}
        >
          <input name="title" required placeholder="Titolo della pagina" className="w-full rounded-lg border border-feltro-300 px-3 py-2" />
          <textarea name="text" required rows={4} placeholder="Incolla qui il testo della pagina" className="w-full rounded-lg border border-feltro-300 px-3 py-2" />
          <button className="rounded-lg bg-salvia-700 px-5 py-2.5 font-semibold text-white hover:bg-salvia-800 disabled:opacity-60" disabled={busy === "analyze"}>
            {busy === "analyze" ? "Analisi…" : "Analizza"}
          </button>
        </form>
        {analysis ? <pre className="mt-4 overflow-auto rounded-lg bg-feltro-100 p-4 text-xs">{JSON.stringify(analysis, null, 2)}</pre> : null}
      </section>

      <section className="rounded-xl border border-feltro-200 bg-white p-5">
        <h2 className="font-display text-xl font-bold text-salvia-900">Report mensile</h2>
        <p className="mt-1 text-sm text-feltro-700">Quali pagine aggiornare: articoli vecchi, pagine con poche richieste, casi di esempio da sostituire.</p>
        <button
          className="mt-4 rounded-lg bg-salvia-700 px-5 py-2.5 font-semibold text-white hover:bg-salvia-800 disabled:opacity-60"
          disabled={busy === "report"}
          onClick={async () => {
            setBusy("report");
            setError("");
            const res = await fetch("/api/ai/monthly-report");
            const j = await res.json().catch(() => ({}));
            if (!res.ok) setError(j.error ?? "Errore.");
            else setReport(j);
            setBusy("");
          }}
        >
          {busy === "report" ? "Generazione…" : "Genera il report"}
        </button>
        {report ? <pre className="mt-4 overflow-auto rounded-lg bg-feltro-100 p-4 text-xs">{JSON.stringify(report, null, 2)}</pre> : null}
      </section>

      {error && <p className="text-sm text-red-700" role="alert">{error}</p>}
    </div>
  );
}
