// Notifica email per le nuove richieste dal form, via Resend.
// Non bloccante: se la chiave o il destinatario mancano, salta in silenzio
// (log) senza far fallire il salvataggio del lead. Se Resend risponde con
// errore, logga e basta: la richiesta è già salvata nel database.

export type NewLeadNotification = {
  id: string;
  name: string;
  phone: string;
  email: string;
  venueType: string;
  sqm?: string | null;
  problem?: string | null;
  sourcePage?: string | null;
  attachmentName?: string | null;
  attachmentUrl?: string | null;
  createdAt: string | Date;
};

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function notifyNewLead(lead: NewLeadNotification): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  const toRaw = process.env.NOTIFY_EMAIL;
  if (!apiKey || !toRaw) {
    console.log("[notify] email nuove richieste non configurata (RESEND_API_KEY o NOTIFY_EMAIL mancanti): notifica saltata.");
    return false;
  }
  const to = toRaw.split(",").map((s) => s.trim()).filter(Boolean);
  if (to.length === 0) {
    console.log("[notify] NOTIFY_EMAIL vuoto: notifica saltata.");
    return false;
  }
  const from = process.env.NOTIFY_FROM ?? "Alessio Acustica <onboarding@resend.dev>";
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://acustica-app.vercel.app").replace(/\/$/, "");
  const when = new Date(lead.createdAt).toLocaleString("it-IT", { timeZone: "Europe/Rome" });
  const subject = `Nuova richiesta: ${lead.name} — ${lead.venueType}`;
  const attachmentLine = lead.attachmentName
    ? lead.attachmentUrl
      ? `Allegato: ${lead.attachmentName} — scaricalo dal pannello: ${siteUrl}/api/admin/leads/${lead.id}/attachment`
      : `Allegato: ${lead.attachmentName}`
    : "Allegato: nessuno";
  const text = [
    `Nuova richiesta di sopralluogo acustico da ${siteUrl}.`,
    ``,
    `Nome: ${lead.name}`,
    `Telefono: ${lead.phone}`,
    `Email: ${lead.email}`,
    `Tipo di locale: ${lead.venueType}`,
    `Metratura: ${lead.sqm ? `${lead.sqm} mq` : "—"}`,
    `Problema: ${lead.problem ?? "—"}`,
    `Pagina di provenienza: ${lead.sourcePage ?? "—"}`,
    `Data: ${when}`,
    attachmentLine,
    ``,
    `Gestisci la richiesta nel pannello: ${siteUrl}/admin/richieste`,
  ].join("\n");
  const row = (label: string, value: string) =>
    `<tr><td style="padding:6px 12px 6px 0;font-weight:600;vertical-align:top;">${escapeHtml(label)}</td><td style="padding:6px 0;">${escapeHtml(value)}</td></tr>`;
  const html = [
    `<p>Nuova richiesta di sopralluogo acustico da <a href="${siteUrl}">${escapeHtml(siteUrl)}</a>.</p>`,
    `<table style="border-collapse:collapse;">`,
    row("Nome", lead.name),
    row("Telefono", lead.phone),
    row("Email", lead.email),
    row("Tipo di locale", lead.venueType),
    row("Metratura", lead.sqm ? `${lead.sqm} mq` : "—"),
    row("Problema", lead.problem ?? "—"),
    row("Pagina di provenienza", lead.sourcePage ?? "—"),
    row("Data", when),
    row("Allegato", lead.attachmentName ?? "nessuno"),
    `</table>`,
    lead.attachmentUrl
      ? `<p>Allegato scaricabile dal pannello (serve login): <a href="${siteUrl}/api/admin/leads/${lead.id}/attachment">${escapeHtml(lead.attachmentName ?? "Scarica allegato")}</a></p>`
      : ``,
    `<p><a href="${siteUrl}/admin/richieste">Apri il pannello Richieste</a></p>`,
  ].join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ from, to, subject, html, text }),
    });
    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      console.error(`[notify] Resend ha risposto ${res.status}: ${detail.slice(0, 300)}`);
      return false;
    }
    return true;
  } catch (err) {
    console.error("[notify] invio email fallito:", err instanceof Error ? err.message : err);
    return false;
  }
}
