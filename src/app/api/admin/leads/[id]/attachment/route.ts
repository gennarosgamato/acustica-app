import { NextResponse } from "next/server";
import { get } from "@vercel/blob";
import { getSession } from "@/lib/auth";
import { getPrisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

// Download dell'allegato di una richiesta. Lo store Blob è privato: il file
// non ha URL pubblici e passa solo da qui, dopo verifica della sessione
// (amministratore o commerciale; il redattore non vede le richieste).
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session || session.role === "REDATTORE") {
    return NextResponse.json({ error: "Accesso negato." }, { status: 403 });
  }
  const { id } = await params;
  const prisma = getPrisma();
  if (!prisma) {
    return NextResponse.json({ error: "Database non configurato." }, { status: 503 });
  }
  const lead = await prisma.lead.findUnique({ where: { id } });
  if (!lead || !lead.attachmentUrl) {
    return NextResponse.json({ error: "Allegato non trovato." }, { status: 404 });
  }
  try {
    const result = await get(lead.attachmentUrl, { access: "private" });
    if (!result) {
      return NextResponse.json({ error: "Allegato non trovato." }, { status: 404 });
    }
    const contentType = result.blob.contentType || "application/octet-stream";
    const fileName = (lead.attachmentName ?? "allegato").replace(/["\r\n]/g, "");
    return new Response(result.stream as unknown as BodyInit, {
      headers: {
        "Content-Type": contentType,
        "Content-Disposition": `attachment; filename="${encodeURIComponent(fileName)}"`,
        "Cache-Control": "private, no-store",
      },
    });
  } catch (err) {
    console.error("[attachment] download fallito:", err instanceof Error ? err.message : err);
    return NextResponse.json({ error: "Download dell'allegato non riuscito." }, { status: 502 });
  }
}
