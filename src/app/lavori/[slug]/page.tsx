import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getWork, WORKS } from "@/lib/data";
import { pageMeta, breadcrumbJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import CtaRilievo from "@/components/CtaRilievo";
import PlaceholderImage from "@/components/PlaceholderImage";

export function generateStaticParams() {
  return WORKS.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const w = getWork((await params).slug);
  if (!w) return {};
  return pageMeta({
    title: `${w.title} | Alessio Acustica`,
    description: `${w.summary} Riverbero da ${w.beforeRt} a ${w.afterRt} secondi.`,
    path: `/lavori/${w.slug}`,
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const w = getWork((await params).slug);
  if (!w) notFound();
  const riduzione = Math.round((1 - w.afterRt / w.beforeRt) * 100);
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "" }, { name: "Lavori", path: "/lavori" }, { name: w.title, path: `/lavori/${w.slug}` }])} />
      <article className="prose max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-salvia-600">{w.sector} · {w.city}</p>
        <h1 className="font-display text-4xl font-bold text-salvia-900">{w.title}</h1>
        {w.example && <p className="rounded-lg bg-amber-50 border border-amber-200 p-3 text-sm text-amber-900">Caso di esempio: misure e descrizione vanno sostituite con i dati reali del lavoro.</p>}
        <PlaceholderImage label="Foto prima/dopo del lavoro" />
        <p>{w.body}</p>
        <h2>Le misure</h2>
        <table className="w-full border-collapse text-left">
          <thead><tr><th className="border-b p-2">Misura</th><th className="border-b p-2">Prima</th><th className="border-b p-2">Dopo</th></tr></thead>
          <tbody>
            <tr><td className="border-b p-2">Tempo di riverbero</td><td className="border-b p-2">{w.beforeRt.toFixed(1)} s</td><td className="border-b p-2">{w.afterRt.toFixed(1)} s</td></tr>
            <tr><td className="border-b p-2">Riduzione</td><td className="border-b p-2" colSpan={2}>−{riduzione}%</td></tr>
          </tbody>
        </table>
      </article>
      <CtaRilievo />
    </>
  );
}
