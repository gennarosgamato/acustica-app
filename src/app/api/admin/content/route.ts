import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { getPrisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

// Salvataggio generico dei contenuti del CMS (pagine, landing, blog, lavori,
// FAQ, recensioni, zone, dati aziendali). Ogni salvataggio crea una Revision
// (storico versioni) quando il DB è configurato. Senza DB risponde 503 con
// spiegazione onesta: i contenuti di default restano quelli in src/lib/data.ts.
const ENTITIES: Record<string, string> = {
  page: "page",
  landing: "landing",
  post: "post",
  work: "work",
  faq: "faq",
  review: "review",
  zone: "zone",
  settings: "businessSettings",
};

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session || session.role === "COMMERCIALE") {
    return NextResponse.json({ error: "Accesso negato." }, { status: 403 });
  }
  const { entity, id, data } = (await req.json().catch(() => ({}))) as {
    entity?: string;
    id?: string;
    data?: Record<string, unknown>;
  };
  if (!entity || !ENTITIES[entity] || !data) {
    return NextResponse.json({ error: "Entità o dati mancanti." }, { status: 400 });
  }
  const prisma = getPrisma();
  if (!prisma) {
    return NextResponse.json(
      { error: "Database non configurato: collega PostgreSQL (vedi README) per salvare le modifiche. I contenuti visibili restano quelli di default." },
      { status: 503 }
    );
  }
  try {
    const model = (prisma as unknown as Record<string, { upsert: (args: unknown) => Promise<unknown> }>)[ENTITIES[entity]];
    const saved = await model.upsert({
      where: id ? { id } : { slug: (data.slug as string) ?? "" },
      update: data,
      create: { ...data },
    });
    // Storico versioni per pagine, landing e articoli
    if (["page", "landing", "post"].includes(entity)) {
      const savedId = (saved as { id: string }).id;
      await prisma.revision.create({
        data: {
          entity: entity[0].toUpperCase() + entity.slice(1),
          entityId: savedId,
          snapshot: data as never,
          author: session.email ? { connect: { email: session.email } } : undefined,
        },
      });
    }
    return NextResponse.json({ ok: true, saved });
  } catch (e) {
    return NextResponse.json({ error: `Salvataggio non riuscito: ${(e as Error).message}` }, { status: 500 });
  }
}
