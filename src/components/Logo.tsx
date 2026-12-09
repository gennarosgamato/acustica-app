// Logo "A · Onda smorzata". Niente aria-label sul link: il nome accessibile
// deve coincidere con il testo visibile (altrimenti axe/Lighthouse segnala
// label-content-name-mismatch). L'SVG è decorativo (aria-hidden).
// Su sfondo scuro (footer) usare onDark: testi chiari per il contrasto.
export default function Logo({ compact = false, onDark = false }: { compact?: boolean; onDark?: boolean }) {
  return (
    <a href="/" className="flex items-center gap-2.5">
      <svg width="44" height="44" viewBox="0 0 44 44" aria-hidden="true">
        <rect width="44" height="44" rx="10" fill="#2f4029" />
        <text x="22" y="20" textAnchor="middle" fontFamily="Georgia, serif" fontSize="15" fontWeight="700" fill="#f3efe7">A</text>
        <path d="M8 28 Q13 24 18 28 T28 28 T38 28" fill="none" stroke="#c6d4ba" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M11 33 Q15 30.5 19 33 T27 33 T35 33" fill="none" stroke="#a3b892" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
      </svg>
      {!compact && (
        <span className="leading-tight">
          <span className={`block font-display text-lg font-bold ${onDark ? "text-feltro-100" : "text-salvia-900"}`}>Alessio Acustica</span>
          <span className={`block text-[11px] uppercase tracking-widest ${onDark ? "text-salvia-200" : "text-salvia-600"}`}>Onda smorzata · Comfort acustico</span>
        </span>
      )}
    </a>
  );
}
