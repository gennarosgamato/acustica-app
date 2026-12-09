"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const form = new FormData(e.currentTarget);
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: form.get("email"), password: form.get("password") }),
    });
    if (res.ok) {
      router.push("/admin");
      router.refresh();
    } else {
      const j = await res.json().catch(() => ({}));
      setError(j.error ?? "Accesso non riuscito.");
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto max-w-md">
      <h1 className="font-display text-3xl font-bold text-salvia-900">Accedi al pannello</h1>
      <form onSubmit={onSubmit} className="mt-6 space-y-4 rounded-xl border border-feltro-200 bg-white p-6">
        <label className="block">
          <span className="mb-1 block text-sm font-medium">Email</span>
          <input name="email" type="email" required autoComplete="email" className="w-full rounded-lg border border-feltro-300 px-3 py-2" />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-medium">Password</span>
          <input name="password" type="password" required autoComplete="current-password" className="w-full rounded-lg border border-feltro-300 px-3 py-2" />
        </label>
        {error && <p className="text-sm text-red-700" role="alert">{error}</p>}
        <button type="submit" disabled={busy} className="w-full rounded-lg bg-salvia-700 px-5 py-3 font-semibold text-white hover:bg-salvia-800 disabled:opacity-60">
          {busy ? "Accesso…" : "Accedi"}
        </button>
      </form>
      <p className="mt-4 text-sm text-feltro-600">
        Credenziali demo (da cambiare in produzione, vedi README e <code>prisma/seed.ts</code>):
        admin@acustica.local / admin123 · redazione@acustica.local / redazione123 · commerciale@acustica.local / commerciale123
      </p>
    </div>
  );
}
