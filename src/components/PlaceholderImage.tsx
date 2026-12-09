// Segnaposto SVG/CSS al posto di foto stock: il brief richiede solo scatti
// reali dei lavori. La didascalia dice sempre che la foto reale va sostituita.
export default function PlaceholderImage({
  label,
  ratio = "16/9",
  className = "",
}: {
  label: string;
  ratio?: string;
  className?: string;
}) {
  return (
    <figure className={`overflow-hidden rounded-xl bg-salvia-100 ${className}`} style={{ aspectRatio: ratio }}>
      <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-salvia-100 via-feltro-200 to-salvia-200 p-4 text-center">
        <svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true">
          <rect x="4" y="8" width="40" height="32" rx="4" fill="none" stroke="#5f7f50" strokeWidth="2" />
          <circle cx="17" cy="18" r="4" fill="none" stroke="#5f7f50" strokeWidth="2" />
          <path d="M6 34 L18 24 L28 32 L36 26 L44 32" fill="none" stroke="#5f7f50" strokeWidth="2" />
        </svg>
        <span className="text-sm font-medium text-salvia-800">{label}</span>
        <span className="text-xs text-salvia-700">Foto reale da sostituire — niente foto stock</span>
      </div>
      <figcaption className="sr-only">{label} — foto reale da sostituire</figcaption>
    </figure>
  );
}
