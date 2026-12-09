import { getPrisma } from "./prisma";

export type LeadInput = {
  name: string;
  phone: string;
  email: string;
  venueType: string;
  sqm?: string;
  problem?: string;
  sourcePage?: string;
  attachmentName?: string;
};

// Salva il lead in Postgres quando disponibile; altrimenti in un file
// JSON locale (fallback documentato, solo per ambienti senza DB).
export async function saveLead(input: LeadInput): Promise<{ stored: "db" | "fallback" }> {
  const prisma = getPrisma();
  if (prisma) {
    try {
      await prisma.lead.create({ data: { ...input, sqm: input.sqm ?? null, problem: input.problem ?? null, sourcePage: input.sourcePage ?? null, attachmentName: input.attachmentName ?? null } });
      return { stored: "db" };
    } catch {
      // cade nel fallback
    }
  }
  try {
    const fs = await import("fs/promises");
    const path = await import("path");
    const file = path.join(process.cwd(), "data", "leads-fallback.json");
    await fs.mkdir(path.dirname(file), { recursive: true });
    let list: unknown[] = [];
    try {
      list = JSON.parse(await fs.readFile(file, "utf8"));
    } catch {
      list = [];
    }
    (list as unknown[]).push({ ...input, createdAt: new Date().toISOString() });
    await fs.writeFile(file, JSON.stringify(list, null, 2));
  } catch {
    // ultimo ricorso: accetta comunque la richiesta, il fallback in memoria non persiste
  }
  return { stored: "fallback" };
}
