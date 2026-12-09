import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { llm, fallbackArticle } from "@/lib/ai";

// Crea articolo da argomento + parola chiave. Restituisce SEMPRE una bozza:
// mai pubblicazione automatica (la pubblicazione avviene solo dal pannello).
export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session || (session.role !== "AMMINISTRATORE" && session.role !== "REDATTORE")) {
    return NextResponse.json({ error: "Accesso negato." }, { status: 403 });
  }
  const { topic, keyword } = (await req.json().catch(() => ({}))) as { topic?: string; keyword?: string };
  if (!topic || !keyword) {
    return NextResponse.json({ error: "Argomento e parola chiave sono obbligatori." }, { status: 400 });
  }
  const prompt = `Scrivi una bozza di articolo in italiano per il blog di un'azienda di acustica ambientale.
Argomento: ${topic}. Parola chiave principale: ${keyword}.
Restituisci un JSON con: title, seoTitle, seoDescription, body (array di 5 paragrafi), faqs (array di 2 oggetti q/a), altTexts (array di 2 stringhe).
Tono diretto e semplice, niente superlativi inventati, niente recensioni false.`;
  try {
    const { text, provider } = await llm(prompt);
    if (provider === "fallback" || !text) {
      return NextResponse.json({ ...fallbackArticle(topic, keyword), status: "BOZZA" });
    }
    try {
      const parsed = JSON.parse(text.replace(/```json|```/g, ""));
      return NextResponse.json({ ...parsed, provider, status: "BOZZA", notice: "Bozza generata con AI: da rivedere da una persona prima della pubblicazione." });
    } catch {
      return NextResponse.json({ provider, status: "BOZZA", title: topic, body: [text], notice: "Bozza generata con AI (testo libero): da rivedere prima della pubblicazione." });
    }
  } catch (e) {
    return NextResponse.json({ error: `Errore del provider AI: ${(e as Error).message}. Riprova più tardi.` }, { status: 502 });
  }
}
