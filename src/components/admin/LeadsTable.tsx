"use client";

import { useEffect, useState } from "react";

type Lead = {
  id: string;
  name: string;
  phone: string;
  email: string;
  venueType: string;
  sqm?: string | null;
  problem?: string | null;
  sourcePage?: string | null;
  status: string;
  notes?: string | null;
  attachmentName?: string | null;
  attachmentUrl?: string | null;
  createdAt: string;
};

const STATUSES = ["NUOVA", "CONTATTATO", "SOPRALLUOGO_FISSATO", "PREVENTIVO_INVIATO", "ACQUISITA", "PERSA"];

export default function LeadsTable() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [status, setStatus] = useState("");
  const [q, setQ] = useState("");
  const [msg, setMsg] = useState("");

  async function load() {
    const params = new URLSearchParams();
    if (status) params.set("status", status);
    if (q) params.set("q", q);
    const res = await fetch(`/api/admin/leads?${params}`);
    const j = await res.json();
    setLeads(j.leads ?? []);
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status]);

  async function setLeadStatus(id: string, newStatus: string) {
    const res = await fetch("/api/admin/leads", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status: newStatus }),
    });
    if (res.ok) {
      setMsg("Stato aggiornato.");
      load();
    } else {
      const j = await res.json().catch(() => ({}));
      setMsg(j.error ?? "Aggiornamento non riuscito.");
    }
  }

  async function deleteLead(id: string, name: string) {
    if (!window.confirm(`Eliminare la richiesta di ${name}? L'eventuale allegato viene eliminato anche dallo storage.`)) return;
    const res = await fetch("/api/admin/leads", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    if (res.ok) {
      setMsg("Richiesta eliminata.");
      load();
    } else {
      const j = await res.json().catch(() => ({}));
      setMsg(j.error ?? "Eliminazione non riuscita.");
    }
  }

  return (
    <div>
      <div className="flex flex-wrap gap-3">
        <label className="flex items-center gap-2 text-sm">
          Stato
          <select value={status} onChange={(e) => setStatus(e.target.value)} className="rounded-lg border border-feltro-300 px-3 py-2">
            <option value="">Tutti</option>
            {STATUSES.map((s) => <option key={s} value={s}>{s.replace(/_/g, " ")}</option>)}
          </select>
        </label>
        <label className="flex items-center gap-2 text-sm">
          Cerca
          <input value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => e.key === "Enter" && load()} placeholder="nome, email, telefono" className="rounded-lg border border-feltro-300 px-3 py-2" />
        </label>
        <button onClick={load} className="rounded-lg border border-salvia-700 px-4 py-2 text-sm font-semibold text-salvia-800">Filtra</button>
        <a href="/api/admin/leads?format=csv" className="rounded-lg bg-salvia-700 px-4 py-2 text-sm font-semibold text-white">Esporta CSV</a>
        <a href="/api/admin/leads?format=xlsx" className="rounded-lg bg-salvia-700 px-4 py-2 text-sm font-semibold text-white">Esporta Excel</a>
      </div>
      {msg && <p className="mt-3 text-sm text-salvia-800" role="status">{msg}</p>}
      {leads.length === 0 ? (
        <p className="mt-6 rounded-xl border border-feltro-200 bg-white p-5 text-feltro-700">
          Nessuna richiesta ancora. Quando arriva una richiesta dal form, compare qui con pagina di provenienza e stato.
        </p>
      ) : (
        <div className="mt-6 space-y-3">
          {leads.map((l) => (
            <article key={l.id} className="rounded-xl border border-feltro-200 bg-white p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-lg font-bold text-salvia-900">{l.name}</h2>
                <span className="text-xs font-semibold uppercase tracking-wide text-salvia-700">{l.status.replace(/_/g, " ")}</span>
              </div>
              <p className="mt-1 text-sm text-feltro-700">
                {l.phone} · {l.email} · {l.venueType}
                {l.sqm ? ` · ${l.sqm} mq` : ""} · pagina: {l.sourcePage ?? "—"} · {new Date(l.createdAt).toLocaleString("it-IT")}
              </p>
              {l.problem && <p className="mt-2 text-sm text-feltro-700">Problema: {l.problem}</p>}
              {l.notes && <p className="mt-2 text-sm italic text-feltro-700">Note: {l.notes}</p>}
              {l.attachmentUrl && (
                <p className="mt-2 text-sm">
                  Allegato:{" "}
                  <a href={`/api/admin/leads/${l.id}/attachment`} className="font-semibold text-salvia-800 underline">
                    Scarica {l.attachmentName ?? "allegato"}
                  </a>
                </p>
              )}
              <div className="mt-3 flex flex-wrap items-center gap-4">
                <label className="flex items-center gap-2 text-sm">
                  Cambia stato
                  <select value={l.status} onChange={(e) => setLeadStatus(l.id, e.target.value)} className="rounded-lg border border-feltro-300 px-2 py-1.5">
                    {STATUSES.map((s) => <option key={s} value={s}>{s.replace(/_/g, " ")}</option>)}
                  </select>
                </label>
                <button onClick={() => deleteLead(l.id, l.name)} className="text-sm font-semibold text-red-700 underline">Elimina</button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
