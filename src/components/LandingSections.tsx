// Renderer delle sezioni di una landing page creata nel CMS.
// Tipi previsti dal brief: hero, vantaggi, metodo, prima-dopo, galleria,
// recensioni, offerta, faq, form. I campi sono letti in modo tollerante:
// il compositore del pannello scrive il formato canonico (vedi
// src/lib/content.ts), ma sezioni vecchie scritte a mano in JSON con campi
// leggermente diversi vengono rese comunque quando possibile.
import LeadForm from "./LeadForm";
import PlaceholderImage from "./PlaceholderImage";
import type { LandingSection } from "@/lib/content";

function str(v: unknown): string {
  return typeof v === "string" ? v : "";
}

function num(v: unknown): number | null {
  if (typeof v === "number" && Number.isFinite(v)) return v;
  if (typeof v === "string" && v.trim() !== "" && !Number.isNaN(Number(v))) return Number(v);
  return null;
}

// Voci di elenco: array di stringhe, oppure testo con una voce per riga.
function stringItems(s: LandingSection): string[] {
  if (Array.isArray(s.items)) {
    return s.items.map((it) => (typeof it === "string" ? it : "")).filter(Boolean);
  }
  const text = str(s.items ?? s.text);
  return text
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
}

type Review = { author: string; business?: string; text: string; rating?: number };

function reviewItems(s: LandingSection): Review[] {
  if (Array.isArray(s.items)) {
    return s.items
      .map((it): Review | null => {
        if (typeof it === "string") {
          // Forma "Autore | Testo" (scritta dal compositore).
          const [author, ...rest] = it.split("|");
          const text = rest.join("|").trim();
          if (!text) return null;
          return { author: author.trim() || "Cliente", text };
        }
        if (it && typeof it === "object") {
          const o = it as Record<string, unknown>;
          const text = str(o.text);
          if (!text) return null;
          return {
            author: str(o.author) || "Cliente",
            business: str(o.business) || undefined,
            text,
            rating: num(o.rating) ?? undefined,
          };
        }
        return null;
      })
      .filter((r): r is Review => r !== null);
  }
  return [];
}

type Faq = { q: string; a: string };

function faqItems(s: LandingSection): Faq[] {
  if (Array.isArray(s.items)) {
    return s.items
      .map((it): Faq | null => {
        if (typeof it === "string") {
          const [q, ...rest] = it.split("|");
          const a = rest.join("|").trim();
          if (!q.trim() || !a) return null;
          return { q: q.trim(), a };
        }
        if (it && typeof it === "object") {
          const o = it as Record<string, unknown>;
          const q = str(o.q ?? o.question);
          const a = str(o.a ?? o.answer);
          if (!q || !a) return null;
          return { q, a };
        }
        return null;
      })
      .filter((f): f is Faq => f !== null);
  }
  return [];
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="font-display text-2xl font-bold text-salvia-900 md:text-3xl">{children}</h2>;
}

function renderSection(s: LandingSection, i: number, sourcePage: string) {
  const key = `${s.type}-${i}`;
  const title = str(s.title);
  switch (s.type) {
    case "hero": {
      return (
        <section key={key} className="rounded-2xl bg-salvia-800 p-6 text-white md:p-10">
          <h1 className="font-display text-3xl font-bold md:text-5xl">{title || str(s.subtitle)}</h1>
          {title && str(s.subtitle) && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-feltro-100">{str(s.subtitle)}</p>}
          {str(s.text) && <p className="mt-4 max-w-2xl leading-relaxed text-feltro-100">{str(s.text)}</p>}
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="/contatti" className="rounded-lg bg-white px-5 py-3 font-semibold text-salvia-900 hover:bg-feltro-100">
              Richiedi il rilievo — 100 €
            </a>
            <a href="/rilievo-fonometrico" className="rounded-lg border border-white px-5 py-3 font-semibold text-white hover:bg-salvia-700">
              Come funziona il rilievo
            </a>
          </div>
        </section>
      );
    }
    case "vantaggi": {
      const items = stringItems(s);
      return (
        <section key={key} className="mt-10">
          {title && <SectionTitle>{title}</SectionTitle>}
          <ul className="mt-4 space-y-3">
            {items.map((it, j) => (
              <li key={j} className="flex gap-3 rounded-xl border border-feltro-200 bg-white p-4 leading-relaxed text-feltro-700">
                <span aria-hidden="true" className="font-bold text-salvia-700">✓</span>
                <span>{it}</span>
              </li>
            ))}
          </ul>
        </section>
      );
    }
    case "metodo": {
      const items = stringItems(s);
      return (
        <section key={key} className="mt-10">
          {title && <SectionTitle>{title}</SectionTitle>}
          <ol className="mt-4 space-y-3">
            {items.map((it, j) => (
              <li key={j} className="flex gap-4 rounded-xl border border-feltro-200 bg-white p-4 leading-relaxed text-feltro-700">
                <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-salvia-700 font-bold text-white">
                  {j + 1}
                </span>
                <span>{it}</span>
              </li>
            ))}
          </ol>
        </section>
      );
    }
    case "prima-dopo": {
      const before = num(s.beforeRt ?? (s as Record<string, unknown>).before);
      const after = num(s.afterRt ?? (s as Record<string, unknown>).after);
      return (
        <section key={key} className="mt-10 rounded-2xl border border-feltro-200 bg-white p-6">
          {title && <SectionTitle>{title}</SectionTitle>}
          {str(s.text) && <p className="mt-3 leading-relaxed text-feltro-700">{str(s.text)}</p>}
          {before !== null && after !== null && (
            <p className="mt-4 text-lg">
              <span className="font-semibold text-salvia-800">
                Riverbero: da {before.toFixed(1)} s a {after.toFixed(1)} s
              </span>{" "}
              <span className="text-feltro-600">({Math.round((1 - after / before) * 100)}% in meno)</span>
            </p>
          )}
        </section>
      );
    }
    case "galleria": {
      const items = stringItems(s);
      return (
        <section key={key} className="mt-10">
          {title && <SectionTitle>{title}</SectionTitle>}
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {items.map((label, j) => (
              <PlaceholderImage key={j} label={label} />
            ))}
          </div>
        </section>
      );
    }
    case "recensioni": {
      const items = reviewItems(s);
      return (
        <section key={key} className="mt-10">
          {title && <SectionTitle>{title}</SectionTitle>}
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {items.map((r, j) => (
              <blockquote key={j} className="rounded-xl border border-feltro-200 bg-white p-5">
                {typeof r.rating === "number" && (
                  <p aria-label={`Valutazione ${r.rating} su 5`} className="text-amber-500">
                    {"★".repeat(Math.max(0, Math.min(5, Math.round(r.rating))))}
                  </p>
                )}
                <p className="mt-2 leading-relaxed text-feltro-700">“{r.text}”</p>
                <footer className="mt-3 text-sm font-semibold text-salvia-800">
                  {r.author}
                  {r.business ? ` — ${r.business}` : ""}
                </footer>
              </blockquote>
            ))}
          </div>
        </section>
      );
    }
    case "offerta": {
      return (
        <section key={key} className="mt-10 rounded-2xl bg-salvia-800 p-6 text-white md:p-8">
          {title && <h2 className="font-display text-2xl font-bold md:text-3xl">{title}</h2>}
          <p className="mt-3 max-w-2xl leading-relaxed text-feltro-100">
            {str(s.text) || "Il rilievo fonometrico costa 100 € e la cifra viene scalata dal preventivo se procedi con i lavori. In un'ora sai quanto rumore c'è davvero nella tua sala."}
          </p>
          <a href="/contatti" className="mt-5 inline-block rounded-lg bg-white px-5 py-3 font-semibold text-salvia-900 hover:bg-feltro-100">
            Richiedi il rilievo — 100 €
          </a>
        </section>
      );
    }
    case "faq": {
      const items = faqItems(s);
      return (
        <section key={key} className="mt-10">
          {title && <SectionTitle>{title}</SectionTitle>}
          <div className="mt-4 space-y-3">
            {items.map((f, j) => (
              <div key={j} className="rounded-xl border border-feltro-200 bg-white p-4">
                <p className="font-semibold text-salvia-900">{f.q}</p>
                <p className="mt-1 leading-relaxed text-feltro-700">{f.a}</p>
              </div>
            ))}
          </div>
        </section>
      );
    }
    case "form": {
      return (
        <section key={key} className="mt-10">
          {title && <SectionTitle>{title}</SectionTitle>}
          <div className="mt-4">
            <LeadForm sourcePage={sourcePage} />
          </div>
        </section>
      );
    }
    default: {
      // Tipi generici (text/heading/list) o sconosciuti con testo: resi come
      // paragrafi, come nella rotta delle pagine CMS.
      const text = str(s.text ?? s.title);
      if (!text) return null;
      return (
        <section key={key} className="mt-8">
          {s.type === "heading" && title ? (
            <SectionTitle>{title}</SectionTitle>
          ) : (
            text.split(/\n\s*\n/).map((para, j) => (
              <p key={j} className="mt-4 leading-relaxed text-feltro-700">
                {para.trim()}
              </p>
            ))
          )}
        </section>
      );
    }
  }
}

export default function LandingSections({
  sections,
  slug,
}: {
  sections: LandingSection[];
  slug: string;
}) {
  return (
    <>
      {sections.map((s, i) => renderSection(s, i, `landing/${slug}`))}
    </>
  );
}
