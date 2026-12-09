import type { Metadata } from "next";
import { getSession } from "@/lib/auth";

export const metadata: Metadata = { title: "Pannello di gestione | Alessio Acustica", robots: { index: false, follow: false } };

const NAV = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/pagine", label: "Pagine e landing" },
  { href: "/admin/blog", label: "Blog" },
  { href: "/admin/lavori", label: "Lavori" },
  { href: "/admin/faq", label: "FAQ, recensioni e zone" },
  { href: "/admin/richieste", label: "Richieste" },
  { href: "/admin/ai", label: "Strumenti AI" },
  { href: "/admin/impostazioni", label: "Impostazioni" },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  return (
    <div className="grid gap-6 md:grid-cols-[220px_1fr]">
      <aside aria-label="Menu del pannello" className="rounded-xl border border-feltro-200 bg-white p-4">
        <h2 className="font-display text-lg font-bold text-salvia-900">Pannello</h2>
        <nav className="mt-3 space-y-1">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="block rounded-lg px-3 py-2 text-sm font-medium text-salvia-800 hover:bg-salvia-50">
              {n.label}
            </a>
          ))}
        </nav>
        {session && (
          <div className="mt-4 rounded-lg bg-salvia-50 p-3 text-sm">
            <p className="text-feltro-700">
              Collegato come <strong className="text-salvia-900">{session.name}</strong>
              <span className="block text-xs text-feltro-600">{session.role}</span>
            </p>
            <form method="POST" action="/api/auth/logout" className="mt-2">
              <button type="submit" className="rounded-lg border border-salvia-700 px-3 py-1.5 text-sm font-semibold text-salvia-800 hover:bg-salvia-100">
                Esci
              </button>
            </form>
          </div>
        )}
        <p className="mt-4 text-xs text-feltro-600">
          Ruoli: Amministratore (tutto), Redattore (pagine, blog, AI), Commerciale (solo richieste).
        </p>
        <a href="/" className="mt-3 block text-sm font-semibold text-salvia-700 underline">← Torna al sito</a>
      </aside>
      <div>{children}</div>
    </div>
  );
}
