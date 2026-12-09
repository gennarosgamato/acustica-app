import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { getPrisma } from "@/lib/prisma";
import { POSTS, WORKS } from "@/lib/data";

// Report mensile: quali pagine aggiornare (vecchie o con poche richieste).
export async function GET() {
  const session = await getSession();
  if (!session || (session.role !== "AMMINISTRATORE" && session.role !== "REDATTORE")) {
    return NextResponse.json({ error: "Accesso negato." }, { status: 403 });
  }
  const prisma = getPrisma();
  let leadsByPage: Record<string, number> = {};
  let leadsTotal = 0;
  if (prisma) {
    try {
      const leads = await prisma.lead.findMany({ select: { sourcePage: true } });
      leadsTotal = leads.length;
      for (const l of leads) {
        const k = l.sourcePage ?? "sconosciuta";
        leadsByPage[k] = (leadsByPage[k] ?? 0) + 1;
      }
    } catch {
      leadsByPage = {};
    }
  }
  const now = new Date();
  const stalePosts = POSTS.filter((p) => {
    const ageDays = (now.getTime() - new Date(p.date).getTime()) / 86_400_000;
    return ageDays > 90;
  }).map((p) => ({ slug: p.slug, title: p.title, reason: "Articolo più vecchio di 90 giorni: verifica dati e link." }));
  const lowLeadPages = ["zone/acireale", "zone/siracusa", "soluzioni/soluzioni-su-misura"]
    .filter((slug) => (leadsByPage[slug] ?? 0) === 0)
    .map((slug) => ({ slug, reason: "Nessuna richiesta registrata da questa pagina: verifica titolo, offerta e invito all'azione." }));
  return NextResponse.json({
    generatedAt: now.toISOString(),
    leadsTotal,
    leadsByPage,
    toUpdate: [
      ...stalePosts,
      ...lowLeadPages,
      ...WORKS.filter((w) => w.example).map((w) => ({ slug: `lavori/${w.slug}`, title: w.title, reason: "Caso di esempio: sostituire con un lavoro reale con foto e misure." })),
    ],
    note: "Report generato dai dati del sito. Le pagine indicate vanno aggiornate da una persona: nessuna modifica automatica.",
  });
}
