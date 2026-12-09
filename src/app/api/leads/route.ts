import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { put } from "@vercel/blob";
import { saveLead } from "@/lib/leads";
import { rateLimit } from "@/lib/ratelimit";

const schema = z.object({
  name: z.string().min(2).max(120),
  phone: z.string().min(6).max(30),
  email: z.string().email().max(120),
  venueType: z.string().min(2).max(80),
  sqm: z.string().max(20).optional(),
  problem: z.string().max(2000).optional(),
  sourcePage: z.string().max(120).optional(),
  website: z.string().optional(), // honeypot
});

const MAX_FILE_BYTES = 10 * 1024 * 1024; // 10 MB

function safeFileName(name: string): string {
  const base = name.split(/[\\/]/).pop() ?? "allegato";
  const clean = base.replace(/[^\w.\-]+/g, "_").replace(/^\.+/, "").slice(0, 80);
  return clean || "allegato";
}

function isAllowedFile(file: File): string | null {
  const name = file.name.toLowerCase();
  const isImage = file.type.startsWith("image/");
  const isPdf = file.type === "application/pdf" || name.endsWith(".pdf");
  if (!isImage && !isPdf) return "Allegato non valido: sono ammessi solo immagini e PDF.";
  if (file.size > MAX_FILE_BYTES) return "Allegato troppo grande: massimo 10 MB.";
  if (file.size === 0) return "Allegato vuoto.";
  return null;
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (!rateLimit(`lead:${ip}`, 5, 60_000)) {
    return NextResponse.json({ error: "Troppe richieste: riprova tra un minuto." }, { status: 429 });
  }

  // Il form invia multipart/form-data con il file reale; si accetta anche
  // JSON (senza allegato) per compatibilità.
  let fields: Record<string, string> = {};
  let file: File | null = null;
  const contentType = req.headers.get("content-type") ?? "";
  try {
    if (contentType.includes("multipart/form-data")) {
      const form = await req.formData();
      for (const [key, value] of form.entries()) {
        if (key === "attachment" && value instanceof File && value.size > 0) {
          file = value;
        } else if (typeof value === "string") {
          fields[key] = value;
        }
      }
    } else {
      const body = (await req.json()) as Record<string, unknown>;
      for (const [key, value] of Object.entries(body)) {
        if (typeof value === "string") fields[key] = value;
      }
    }
  } catch {
    return NextResponse.json({ error: "Richiesta non valida." }, { status: 400 });
  }

  const parsed = schema.safeParse(fields);
  if (!parsed.success) {
    return NextResponse.json({ error: "Controlla i campi del modulo." }, { status: 400 });
  }
  if (file) {
    const fileError = isAllowedFile(file);
    if (fileError) return NextResponse.json({ error: fileError }, { status: 400 });
  }

  // Honeypot: se compilato, è uno spam bot — finto successo, niente salvataggio.
  if (parsed.data.website) {
    return NextResponse.json({ ok: true });
  }
  const { website: _honeypot, ...lead } = parsed.data;

  // Carica l'allegato su Vercel Blob (store privato "acustica-allegati").
  // Se il Blob non è configurato, la richiesta si salva comunque senza allegato.
  let attachment: { attachmentName: string; attachmentUrl: string } | null = null;
  if (file) {
    const leadId = crypto.randomUUID();
    try {
      const blob = await put(`allegati/${leadId}/${Date.now()}-${safeFileName(file.name)}`, file, {
        access: "private",
        contentType: file.type || undefined,
      });
      attachment = { attachmentName: file.name, attachmentUrl: blob.url };
      const result = await saveLead({ ...lead, id: leadId, ...attachment });
      return NextResponse.json({ ok: true, stored: result.stored });
    } catch (err) {
      console.error("[leads] upload allegato su Blob fallito, salvo la richiesta senza allegato:", err instanceof Error ? err.message : err);
    }
  }

  const result = await saveLead(lead);
  return NextResponse.json({ ok: true, stored: result.stored });
}
