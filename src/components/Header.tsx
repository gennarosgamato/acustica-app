import Logo from "./Logo";

const NAV = [
  { href: "/il-problema-del-rumore", label: "Il problema" },
  { href: "/comfort-acustico-e-riverbero", label: "Riverbero" },
  { href: "/il-metodo", label: "Il metodo" },
  { href: "/soluzioni/pannelli-a-soffitto", label: "Soluzioni" },
  { href: "/settori/ristoranti-e-pizzerie", label: "Settori" },
  { href: "/lavori", label: "Lavori" },
  { href: "/blog", label: "Blog" },
  { href: "/faq", label: "FAQ" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-feltro-200 bg-feltro-50/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Logo />
        <nav aria-label="Navigazione principale" className="hidden items-center gap-5 text-sm font-medium text-salvia-800 lg:flex">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="hover:text-salvia-600 hover:underline">
              {n.label}
            </a>
          ))}
        </nav>
        <a
          href="/contatti"
          className="rounded-lg bg-salvia-700 px-4 py-2 text-sm font-semibold text-white hover:bg-salvia-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-salvia-700"
        >
          Richiedi il rilievo
        </a>
      </div>
      <nav aria-label="Navigazione mobile" className="flex gap-4 overflow-x-auto border-t border-feltro-200 px-4 py-2 text-sm font-medium text-salvia-800 lg:hidden">
        {NAV.map((n) => (
          <a key={n.href} href={n.href} className="whitespace-nowrap hover:text-salvia-600">
            {n.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
