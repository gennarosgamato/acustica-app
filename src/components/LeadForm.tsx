"use client";

import { useState } from "react";

const VENUE_TYPES = ["Ristorante / pizzeria", "Bar / locale", "Ufficio / open space", "Hotel", "Altro"];

export default function LeadForm({ sourcePage }: { sourcePage: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setError("");
    const form = new FormData(e.currentTarget);
    const res = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.get("name"),
        phone: form.get("phone"),
        email: form.get("email"),
        venueType: form.get("venueType"),
        sqm: form.get("sqm"),
        problem: form.get("problem"),
        website: form.get("website"), // honeypot anti-spam
        sourcePage,
        attachmentName: (form.get("attachment") as File)?.name || undefined,
      }),
    });
    if (res.ok) {
      setStatus("ok");
    } else {
      const j = await res.json().catch(() => ({}));
      setError(j.error ?? "Si è verificato un errore. Riprova o chiamaci.");
      setStatus("error");
    }
  }

  if (status === "ok") {
    return (
      <div className="rounded-xl border border-salvia-300 bg-salvia-50 p-6" role="status">
        <h3 className="font-display text-xl font-bold text-salvia-900">Richiesta inviata, grazie.</h3>
        <p className="mt-2 text-salvia-800">
          Ti rispondiamo entro <strong>1 giorno lavorativo</strong>. Se hai fretta, chiamaci o scrivici su WhatsApp: trovi i pulsanti in fondo alla pagina.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-xl border border-feltro-300 bg-white p-6 shadow-sm" aria-label="Modulo di richiesta rilievo">
      <p className="text-sm text-feltro-700">
        Raccontaci il tuo locale: ti rispondiamo entro <strong>1 giorno lavorativo</strong>.
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1 block text-sm font-medium">Nome e cognome *</span>
          <input name="name" required autoComplete="name" className="w-full rounded-lg border border-feltro-300 px-3 py-2" />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-medium">Telefono *</span>
          <input name="phone" required type="tel" autoComplete="tel" className="w-full rounded-lg border border-feltro-300 px-3 py-2" />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-medium">Email *</span>
          <input name="email" required type="email" autoComplete="email" className="w-full rounded-lg border border-feltro-300 px-3 py-2" />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-medium">Tipo di locale *</span>
          <select name="venueType" required className="w-full rounded-lg border border-feltro-300 px-3 py-2" defaultValue="">
            <option value="" disabled>Seleziona…</option>
            {VENUE_TYPES.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-medium">Metratura (mq)</span>
          <input name="sqm" inputMode="numeric" className="w-full rounded-lg border border-feltro-300 px-3 py-2" />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-medium">Allega planimetria o foto</span>
          <input name="attachment" type="file" accept="image/*,.pdf" className="w-full text-sm" />
          <span className="text-xs text-feltro-600">Facoltativo: ci aiuta a capire la sala prima del sopralluogo.</span>
        </label>
      </div>
      <label className="block">
        <span className="mb-1 block text-sm font-medium">Qual è il problema principale?</span>
        <textarea name="problem" rows={3} className="w-full rounded-lg border border-feltro-300 px-3 py-2" placeholder="Es. a sala piena non si riesce a parlare, le recensioni parlano di rumore…" />
      </label>
      {/* Honeypot anti-spam: campo nascosto, deve restare vuoto */}
      <div aria-hidden="true" className="hidden">
        <label>Non compilare questo campo<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <label className="flex items-start gap-2 text-sm">
        <input name="privacy" type="checkbox" required className="mt-0.5" />
        <span>Ho letto l&apos;informativa privacy e acconsento al trattamento dei dati per essere ricontattato. *</span>
      </label>
      {status === "error" && <p className="text-sm text-red-700" role="alert">{error}</p>}
      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full rounded-lg bg-salvia-700 px-5 py-3 font-semibold text-white hover:bg-salvia-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-salvia-700 disabled:opacity-60"
      >
        {status === "sending" ? "Invio…" : "Richiedi il rilievo — 100 €"}
      </button>
      <p className="text-xs text-feltro-600">
        Il rilievo costa 100 € e la cifra viene scalata dal preventivo se procedi con i lavori. Nessuno spam: usiamo i tuoi dati solo per ricontattarti.
      </p>
    </form>
  );
}
