import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta, breadcrumbJsonLd } from "@/lib/seo";
import { METHOD_STEPS, SOLUTIONS, SECTORS } from "@/lib/data";
import { getWorks, getPosts, getReviews, getSite } from "@/lib/content";
import JsonLd from "@/components/JsonLd";
import PlaceholderImage from "@/components/PlaceholderImage";
import LeadForm from "@/components/LeadForm";

export const dynamic = "force-dynamic";

export const metadata: Metadata = pageMeta({
  title: "Alessio Acustica — Comfort acustico per ristoranti, bar, uffici e hotel",
  description:
    "Sale rumorose? Misuriamo rumore e riverbero, progettiamo pannelli fonoassorbenti e li installiamo senza chiudere il locale. Rilievo a 100 €, scalati dal preventivo.",
  path: "",
});

export default async function Home() {
  const [works, posts, reviews, site] = await Promise.all([
    getWorks(),
    getPosts(),
    getReviews(),
    getSite(),
  ]);
  const showingExampleWorks = works.length > 0 && works.every((w) => w.example);
  const showingExampleReviews = reviews.length > 0 && reviews.every((r) => r.author.includes("esempio"));
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "" }])} />
      <JsonLd
        data={{
          "@type": "Service",
          name: "Comfort acustico per locali",
          provider: { "@type": "Organization", name: site.name, url: site.url },
          areaServed: "Catania e provincia",
          offers: { "@type": "Offer", price: "100", priceCurrency: "EUR", description: "Rilievo fonometrico, scalato dal preventivo se si procede." },
        }}
      />
      <section aria-labelledby="home-title" className="grid items-center gap-10 pt-6 md:grid-cols-2 md:gap-16 md:pt-16">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-salvia-600">Comfort acustico · Ristoranti, bar, uffici, hotel</p>
          <h1 id="home-title" className="mt-4 font-display text-5xl font-bold leading-tight text-salvia-900 md:text-6xl">
            Sale più silenziose, clienti che restano.
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-feltro-700">
            Misuriamo il rumore e il riverbero del tuo locale, progettiamo pannelli fonoassorbenti su misura
            e li installiamo <strong>senza chiudere l&apos;attività</strong>. Alla fine verifichiamo il risultato con una seconda misura.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="/contatti" className="rounded-lg bg-salvia-700 px-5 py-3 font-semibold text-white hover:bg-salvia-800">Richiedi il rilievo — 100 €</a>
            <a href="/il-metodo" className="rounded-lg border border-salvia-700 px-5 py-3 font-semibold text-salvia-800 hover:bg-salvia-50">Scopri il metodo in 5 passi</a>
          </div>
          <p className="mt-4 text-sm text-feltro-600">Risposta entro 1 giorno lavorativo. Rilievo scalato dal preventivo.</p>
        </div>
        <PlaceholderImage label="Sala trattata: pannelli a soffitto" />
      </section>

      <section aria-labelledby="problema" className="mt-20 md:mt-28">
        <h2 id="problema" className="font-display text-3xl font-bold text-salvia-900">Il problema: una sala rumorosa fa perdere clienti</h2>
        <p className="mt-4 max-w-3xl leading-relaxed text-feltro-700">
          Quando in sala non si riesce a parlare, i clienti alzano la voce, mangiano in fretta e non tornano.
          Le recensioni negative parlano di rumore. Non è colpa della musica: è il riverbero.
          <a className="ml-1 font-medium text-salvia-700 underline" href="/il-problema-del-rumore">Leggi cosa succede in una sala rumorosa →</a>
        </p>
        <div className="mt-10 grid gap-8 md:grid-cols-3 md:gap-10">
          {[
            { t: "Clienti", d: "Non riescono a conversare e restano meno." },
            { t: "Personale", d: "A fine turno è affaticato dal rumore." },
            { t: "Recensioni", d: "Il rumore finisce nelle recensioni online." },
          ].map((c) => (
            <article key={c.t} className="border-t-2 border-salvia-300 pt-5">
              <h3 className="font-display text-xl font-bold text-salvia-900">{c.t}</h3>
              <p className="mt-2 leading-relaxed text-feltro-700">{c.d}</p>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="soluzioni" className="mt-20 rounded-3xl bg-salvia-50 px-6 py-12 md:mt-28 md:px-12 md:py-16">
        <h2 id="soluzioni" className="font-display text-3xl font-bold text-salvia-900">Le soluzioni</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {SOLUTIONS.map((s) => (
            <article key={s.slug} className="flex flex-col rounded-2xl bg-white p-7">
              <h3 className="font-display text-xl font-bold text-salvia-900">{s.title}</h3>
              <p className="mt-3 flex-1 leading-relaxed text-feltro-700">{s.short}</p>
              <Link href={`/soluzioni/${s.slug}`} className="mt-5 font-semibold text-salvia-700 underline">Scopri →</Link>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="metodo" className="mt-20 md:mt-28">
        <h2 id="metodo" className="font-display text-3xl font-bold text-salvia-900">Il metodo in 5 passi</h2>
        <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          {METHOD_STEPS.map((s) => (
            <li key={s.n}>
              <span className="font-display text-5xl font-bold leading-none text-salvia-400" aria-hidden="true">{s.n}</span>
              <h3 className="mt-4 font-display text-lg font-bold text-salvia-900">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-feltro-700">{s.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-10"><a className="font-semibold text-salvia-700 underline" href="/il-metodo">Il metodo spiegato passo passo →</a></p>
      </section>

      <section aria-labelledby="settori" className="mt-20 md:mt-28">
        <h2 id="settori" className="font-display text-3xl font-bold text-salvia-900">Per chi lavoriamo</h2>
        <div className="mt-10 grid gap-x-12 gap-y-10 sm:grid-cols-2">
          {SECTORS.map((s) => (
            <article key={s.slug} className="border-t border-feltro-300 pt-6">
              <h3 className="font-display text-xl font-bold text-salvia-900">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-feltro-700">{s.short}</p>
              <Link href={`/settori/${s.slug}`} className="mt-3 inline-block font-semibold text-salvia-700 underline">Scopri →</Link>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="lavori" className="mt-20 md:mt-28">
        <h2 id="lavori" className="font-display text-3xl font-bold text-salvia-900">Lavori realizzati</h2>
        {showingExampleWorks && <p className="mt-3 text-sm text-feltro-600">Casi di esempio con misure prima/dopo — da sostituire con lavori reali.</p>}
        <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
          {works.slice(0, 3).map((w) => (
            <article key={w.slug}>
              <PlaceholderImage label={w.title} ratio="16/9" />
              <h3 className="mt-5 font-display text-lg font-bold text-salvia-900">{w.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-feltro-700">{w.summary}</p>
              {typeof w.beforeRt === "number" && typeof w.afterRt === "number" && (
                <p className="mt-3 text-sm font-semibold text-salvia-800">
                  Riverbero: da {w.beforeRt.toFixed(1)} s a {w.afterRt.toFixed(1)} s
                </p>
              )}
              <Link href={`/lavori/${w.slug}`} className="mt-3 inline-block font-semibold text-salvia-700 underline">Vedi il caso →</Link>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="recensioni" className="mt-20 md:mt-28">
        <h2 id="recensioni" className="font-display text-3xl font-bold text-salvia-900">Cosa dicono i clienti</h2>
        {showingExampleReviews && <p className="mt-3 text-sm text-feltro-600">Recensioni di esempio — da sostituire con recensioni reali e verificabili.</p>}
        <div className="mt-10 grid gap-10 md:grid-cols-3">
          {reviews.map((r) => (
            <figure key={r.author} className="border-l-2 border-salvia-300 pl-6">
              <blockquote className="text-lg leading-relaxed text-feltro-700">“{r.text}”</blockquote>
              <figcaption className="mt-4 text-sm font-semibold text-salvia-800">
                {r.author}{r.business ? ` · ${r.business}` : ""} — {"★".repeat(r.rating)}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section aria-labelledby="blog-home" className="mt-20 md:mt-28">
        <h2 id="blog-home" className="font-display text-3xl font-bold text-salvia-900">Dal blog</h2>
        <div className="mt-10 grid gap-10 md:grid-cols-3">
          {posts.slice(0, 3).map((p) => (
            <article key={p.slug} className="border-t border-feltro-300 pt-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-salvia-600">{p.category}</p>
              <h3 className="mt-3 font-display text-lg font-bold text-salvia-900">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-feltro-700">{p.excerpt}</p>
              <Link href={`/blog/${p.slug}`} className="mt-3 inline-block font-semibold text-salvia-700 underline">Leggi →</Link>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="contatti-home" className="mt-20 md:mt-28">
        <h2 id="contatti-home" className="font-display text-3xl font-bold text-salvia-900">Richiedi il rilievo</h2>
        <div className="mt-10 max-w-2xl">
          <LeadForm sourcePage="home" />
        </div>
      </section>
    </>
  );
}
