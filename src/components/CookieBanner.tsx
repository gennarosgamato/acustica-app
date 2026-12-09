"use client";

import { useEffect, useState } from "react";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem("aa_cookie_choice")) setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  function choose(v: string) {
    try {
      localStorage.setItem("aa_cookie_choice", v);
    } catch {
      /* consenso non persistito, il banner ricomparirà */
    }
    setVisible(false);
  }

  if (!visible) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-[60] p-4 md:bottom-4 md:left-4 md:right-auto md:max-w-md" role="dialog" aria-label="Informativa cookie" aria-live="polite">
      <div className="rounded-xl border border-feltro-300 bg-white p-5 shadow-lg">
        <h2 className="font-display text-lg font-bold text-salvia-900">Cookie e privacy</h2>
        <p className="mt-2 text-sm text-feltro-700">
          Usiamo solo cookie tecnici, necessari al funzionamento del sito. Nessun cookie di profilazione senza il tuo consenso.
          Leggi l&apos;informativa nella pagina <a className="underline" href="/cookie">Cookie</a>.
        </p>
        <div className="mt-4 flex gap-2">
          <button onClick={() => choose("solo-tecnici")} className="rounded-lg bg-salvia-700 px-4 py-2 text-sm font-semibold text-white hover:bg-salvia-800">
            Solo tecnici
          </button>
          <button onClick={() => choose("accetta")} className="rounded-lg border border-salvia-700 px-4 py-2 text-sm font-semibold text-salvia-800 hover:bg-salvia-50">
            Accetta tutti
          </button>
        </div>
      </div>
    </div>
  );
}
