import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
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
  attachmentName: z.string().max(200).optional(),
  website: z.string().optional(), // honeypot
});

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (!rateLimit(`lead:${ip}`, 5, 60_000)) {
    return NextResponse.json({ error: "Troppe richieste: riprova tra un minuto." }, { status: 429 });
  }
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Richiesta non valida." }, { status: 400 });
  }
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Controlla i campi del modulo." }, { status: 400 });
  }
  // Honeypot: se compilato, è uno spam bot — finto successo, niente salvataggio.
  if (parsed.data.website) {
    return NextResponse.json({ ok: true });
  }
  const { website: _honeypot, ...lead } = parsed.data;
  const result = await saveLead(lead);
  return NextResponse.json({ ok: true, stored: result.stored });
}
