import { after } from "next/server";
import { getPrisma } from "./prisma";
import { notifyNewLead, type NewLeadNotification } from "./notify";

export type LeadInput = {
  id?: string;
  name: string;
  phone: string;
  email: string;
  venueType: string;
  sqm?: string;
  problem?: string;
  sourcePage?: string;
  attachmentName?: string;
  attachmentUrl?: string;
};

export type SavedLead = NewLeadNotification & { stored: "db" | "fallback" };

// Notifica email non bloccante: dopo la risposta, mai far fallire il
// salvataggio se l'email fallisce. `after()` richiede il contesto di una
// richiesta Next.js: se non disponibile, si ripiega sul fire-and-forget.
function scheduleNotify(lead: NewLeadNotification) {
  const run = () => notifyNewLead(lead).catch(() => undefined);
  try {
    after(run);
  } catch {
    void run();
  }
}

// Salva il lead in Postgres quando disponibile; altrimenti in un file
// JSON locale (fallback documentato, solo per ambienti senza DB).
export async function saveLead(input: LeadInput): Promise<SavedLead> {
  const prisma = getPrisma();
  if (prisma) {
    try {
      const created = await prisma.lead.create({
        data: {
          ...(input.id ? { id: input.id } : {}),
          name: input.name,
          phone: input.phone,
          email: input.email,
          venueType: input.venueType,
          sqm: input.sqm ?? null,
          problem: input.problem ?? null,
          sourcePage: input.sourcePage ?? null,
          attachmentName: input.attachmentName ?? null,
          attachmentUrl: input.attachmentUrl ?? null,
        },
      });
      const lead: SavedLead = {
        id: created.id,
        name: created.name,
        phone: created.phone,
        email: created.email,
        venueType: created.venueType,
        sqm: created.sqm,
        problem: created.problem,
        sourcePage: created.sourcePage,
        attachmentName: created.attachmentName,
        attachmentUrl: created.attachmentUrl,
        createdAt: created.createdAt.toISOString(),
        stored: "db",
      };
      scheduleNotify(lead);
      return lead;
    } catch {
      // cade nel fallback
    }
  }
  const lead: SavedLead = {
    id: input.id ?? crypto.randomUUID(),
    name: input.name,
    phone: input.phone,
    email: input.email,
    venueType: input.venueType,
    sqm: input.sqm ?? null,
    problem: input.problem ?? null,
    sourcePage: input.sourcePage ?? null,
    attachmentName: input.attachmentName ?? null,
    attachmentUrl: input.attachmentUrl ?? null,
    createdAt: new Date().toISOString(),
    stored: "fallback",
  };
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
    (list as unknown[]).push(lead);
    await fs.writeFile(file, JSON.stringify(list, null, 2));
  } catch {
    // ultimo ricorso: accetta comunque la richiesta, il fallback in memoria non persiste
  }
  scheduleNotify(lead);
  return lead;
}

// Aggiorna l'allegato di un lead già salvato (dopo l'upload su Blob).
export async function setLeadAttachment(
  id: string,
  attachment: { attachmentName: string; attachmentUrl: string }
): Promise<void> {
  const prisma = getPrisma();
  if (prisma) {
    try {
      await prisma.lead.update({ where: { id }, data: attachment });
      return;
    } catch {
      return;
    }
  }
  try {
    const fs = await import("fs/promises");
    const path = await import("path");
    const file = path.join(process.cwd(), "data", "leads-fallback.json");
    const raw = await fs.readFile(file, "utf8");
    const list = JSON.parse(raw) as Array<Record<string, unknown>>;
    const item = list.find((l) => l.id === id);
    if (item) {
      item.attachmentName = attachment.attachmentName;
      item.attachmentUrl = attachment.attachmentUrl;
      await fs.writeFile(file, JSON.stringify(list, null, 2));
    }
  } catch {
    // fallback non disponibile: niente da aggiornare
  }
}
