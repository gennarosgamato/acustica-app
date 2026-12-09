import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { getPrisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

// Rotta di migrazione UNA TANTUM (da rimuovere dopo l'uso): in sandbox le
// connessioni TCP dirette a Neon sono bloccate, quindi la DDL viene eseguita
// dal runtime Vercel, che al database si collega senza problemi.
// Aggiunge Lead.attachmentUrl se manca e verifica la presenza della colonna.
export async function POST() {
  const session = await getSession();
  if (!session || session.role !== "AMMINISTRATORE") {
    return NextResponse.json({ error: "Accesso negato." }, { status: 403 });
  }
  const prisma = getPrisma();
  if (!prisma) {
    return NextResponse.json({ error: "Database non configurato." }, { status: 503 });
  }
  try {
    await prisma.$executeRawUnsafe(
      `ALTER TABLE "Lead" ADD COLUMN IF NOT EXISTS "attachmentUrl" TEXT`
    );
    const rows = (await prisma.$queryRawUnsafe(
      `SELECT column_name FROM information_schema.columns WHERE table_name = 'Lead' AND column_name = 'attachmentUrl'`
    )) as Array<{ column_name: string }>;
    return NextResponse.json({ ok: true, attachmentUrlColumn: rows.length > 0 });
  } catch (err) {
    console.error("[migrate] DDL fallita:", err instanceof Error ? err.message : err);
    return NextResponse.json({ error: "Migrazione fallita." }, { status: 500 });
  }
}
