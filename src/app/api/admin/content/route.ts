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
  // Le pagine non hanno un campo `body` nello schema: il testo libero
  // diventa sezioni content [{type:"text", text:"..."}] (stessa conversione
  // del form; qui copre anche chi chiama l'API direttamente).
  if (entity === "page" && typeof data.body === "string" && data.body.trim()) {
    data.content = [{ type: "text", text: data.body }];
    delete data.body;
  }
  try {
    const model = (
      prisma as unknown as Record<
        string,
        {
          upsert: (args: unknown) => Promise<unknown>;
          create: (args: unknown) => Promise<unknown>;
        }
      >
    )[ENTITIES[entity]];
    // Entità con slug (page/landing/post/work/zone): upsert per id o slug.
    // BusinessSettings: riga unica con id "default" (come da seed).
    // FAQ e recensioni non hanno slug né id in creazione: semplice create.
    // Prima della correzione, la creazione di FAQ/recensioni/impostazioni
    // falliva sempre con "Unknown argument `slug`" (verificato 2026-12-09).
    let saved: unknown;
    if (id) {
      saved = await model.upsert({ where: { id }, update: data, create: { ...data } });
    } else if (typeof data.slug === "string" && data.slug) {
      saved = await model.upsert({
        where: { slug: data.slug },
        update: data,
        create: { ...data },
      });
    } else if (entity === "settings") {
      saved = await model.upsert({
        where: { id: "default" },
        update: data,
        create: { id: "default", ...data },
      });
    } else {
      saved = await model.create({ data: { ...data } });
    }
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

// Eliminazione di un contenuto del CMS (per slug o id). Le impostazioni
// aziendali non si possono eliminare (riga unica). Le Revision collegate
// vengono rimosse insieme all'entità.
export async function DELETE(req: NextRequest) {
  const session = await getSession();
  if (!session || session.role === "COMMERCIALE") {
    return NextResponse.json({ error: "Accesso negato." }, { status: 403 });
  }
  const { entity, id, slug } = (await req.json().catch(() => ({}))) as {
    entity?: string;
    id?: string;
    slug?: string;
  };
  if (!entity || !ENTITIES[entity] || entity === "settings" || (!id && !slug)) {
    return NextResponse.json({ error: "Entità o identificativo mancanti." }, { status: 400 });
  }
  const prisma = getPrisma();
  if (!prisma) {
    return NextResponse.json({ error: "Database non configurato." }, { status: 503 });
  }
  try {
    const model = (
      prisma as unknown as Record<string, { delete: (args: unknown) => Promise<unknown> }>
    )[ENTITIES[entity]];
    const where = id ? { id } : { slug };
    const deleted = (await model.delete({ where })) as { id: string };
    await prisma.revision.deleteMany({ where: { entityId: deleted.id } });
    return NextResponse.json({ ok: true, deleted });
  } catch (e) {
    return NextResponse.json({ error: `Eliminazione non riuscita: ${(e as Error).message}` }, { status: 500 });
  }
}
