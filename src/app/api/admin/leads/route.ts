import { NextRequest, NextResponse } from "next/server";
import ExcelJS from "exceljs";
import { del } from "@vercel/blob";
import { getSession } from "@/lib/auth";
import { getPrisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

// Elenco richieste con filtri e ricerca; export CSV con ?format=csv, Excel con ?format=xlsx
export async function GET(req: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Accesso negato." }, { status: 403 });
  const { searchParams } = new URL(req.url);
  const status = searchParams.get("status") ?? undefined;
  const q = searchParams.get("q") ?? "";
  const format = searchParams.get("format");
  const prisma = getPrisma();
  let leads: Array<Record<string, unknown>> = [];
  if (prisma) {
    try {
      const rows = await prisma.lead.findMany({
        where: {
          ...(status ? { status: status as never } : {}),
          ...(q ? { OR: [{ name: { contains: q, mode: "insensitive" } }, { email: { contains: q, mode: "insensitive" } }, { phone: { contains: q } }] } : {}),
        },
        orderBy: { createdAt: "desc" },
        take: 500,
      });
      leads = rows as unknown as Array<Record<string, unknown>>;
    } catch {
      leads = [];
    }
  } else {
    try {
      const fs = await import("fs/promises");
      const path = await import("path");
      const raw = await fs.readFile(path.join(process.cwd(), "data", "leads-fallback.json"), "utf8");
      leads = JSON.parse(raw) as Array<Record<string, unknown>>;
      if (status) leads = leads.filter((l) => l.status === status);
      if (q) leads = leads.filter((l) => String(l.name ?? "").toLowerCase().includes(q.toLowerCase()));
    } catch {
      leads = [];
    }
  }
  if (format === "xlsx") {
    const workbook = new ExcelJS.Workbook();
    workbook.creator = "Alessio Acustica";
    workbook.created = new Date();
    const ws = workbook.addWorksheet("Richieste");
    ws.columns = [
      { header: "Nome", key: "name", width: 24 },
      { header: "Telefono", key: "phone", width: 16 },
      { header: "Email", key: "email", width: 28 },
      { header: "Tipo locale", key: "venueType", width: 20 },
      { header: "Metratura", key: "sqm", width: 11 },
      { header: "Problema", key: "problem", width: 50 },
      { header: "Allegato", key: "attachment", width: 24 },
      { header: "Stato", key: "status", width: 20 },
      { header: "Pagina di provenienza", key: "sourcePage", width: 22 },
      { header: "Data", key: "createdAt", width: 18 },
    ];
    for (const l of leads) {
      ws.addRow({
        name: l.name ?? "",
        phone: l.phone ?? "",
        email: l.email ?? "",
        venueType: l.venueType ?? "",
        sqm: l.sqm ?? "",
        problem: l.problem ?? "",
        attachment: l.attachmentName ?? "",
        status: String(l.status ?? "NUOVA").replace(/_/g, " "),
        sourcePage: l.sourcePage ?? "",
        createdAt: l.createdAt ? new Date(String(l.createdAt)) : "",
      });
    }
    ws.getRow(1).font = { bold: true };
    ws.getColumn("createdAt").numFmt = "dd/mm/yyyy hh:mm";
    const buffer = await workbook.xlsx.writeBuffer();
    const today = new Date().toISOString().slice(0, 10);
    return new Response(buffer as unknown as BodyInit, {
      headers: {
        "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        "Content-Disposition": `attachment; filename=richieste-${today}.xlsx`,
      },
    });
  }
  if (format === "csv") {
    const header = "data;nome;telefono;email;tipo_locale;mq;problema;pagina;stato\n";
    const rows = leads
      .map((l) =>
        [l.createdAt, l.name, l.phone, l.email, l.venueType, l.sqm ?? "", (l.problem ?? "").toString().replace(/;/g, ","), l.sourcePage ?? "", l.status ?? "NUOVA"]
          .map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`)
          .join(";")
      )
      .join("\n");
    return new Response(header + rows, { headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": "attachment; filename=richieste.csv" } });
  }
  return NextResponse.json({ leads, db: Boolean(prisma) });
}

// Aggiorna stato / note di una richiesta
export async function PATCH(req: NextRequest) {
  const session = await getSession();
  if (!session || session.role === "REDATTORE") {
    return NextResponse.json({ error: "Accesso negato." }, { status: 403 });
  }
  const { id, status, notes } = (await req.json().catch(() => ({}))) as { id?: string; status?: string; notes?: string };
  if (!id) return NextResponse.json({ error: "ID mancante." }, { status: 400 });
  const prisma = getPrisma();
  if (prisma) {
    try {
      const updated = await prisma.lead.update({ where: { id }, data: { ...(status ? { status: status as never } : {}), ...(notes !== undefined ? { notes } : {}) } });
      return NextResponse.json({ ok: true, lead: updated });
    } catch {
      return NextResponse.json({ error: "Richiesta non trovata." }, { status: 404 });
    }
  }
  return NextResponse.json({ error: "Database non configurato: impossibile aggiornare lo stato." }, { status: 503 });
}

// Elimina una richiesta (e il suo allegato su Blob, se presente)
export async function DELETE(req: NextRequest) {
  const session = await getSession();
  if (!session || session.role === "REDATTORE") {
    return NextResponse.json({ error: "Accesso negato." }, { status: 403 });
  }
  const { id } = (await req.json().catch(() => ({}))) as { id?: string };
  if (!id) return NextResponse.json({ error: "ID mancante." }, { status: 400 });
  const prisma = getPrisma();
  if (!prisma) {
    return NextResponse.json({ error: "Database non configurato: impossibile eliminare." }, { status: 503 });
  }
  try {
    const lead = await prisma.lead.findUnique({ where: { id } });
    if (!lead) return NextResponse.json({ error: "Richiesta non trovata." }, { status: 404 });
    await prisma.lead.delete({ where: { id } });
    if (lead.attachmentUrl) {
      try {
        await del(lead.attachmentUrl);
      } catch (err) {
        console.error("[leads] eliminazione blob allegato fallita:", err instanceof Error ? err.message : err);
      }
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Richiesta non trovata." }, { status: 404 });
  }
}
