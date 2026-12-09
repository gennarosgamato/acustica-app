import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { llm, fallbackAnalysis } from "@/lib/ai";

// Analizza una pagina e restituisce miglioramenti in ordine di priorità.
// I miglioramenti si applicano solo come bozza dal pannello, mai in automatico.
export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session || (session.role !== "AMMINISTRATORE" && session.role !== "REDATTORE")) {
    return NextResponse.json({ error: "Accesso negato." }, { status: 403 });
  }
  const { title, text } = (await req.json().catch(() => ({}))) as { title?: string; text?: string };
  if (!title || !text) {
    return NextResponse.json({ error: "Titolo e testo della pagina sono obbligatori." }, { status: 400 });
  }
  const prompt = `Analizza questa pagina web in italiano e restituisci un JSON con "issues": array di oggetti {priority (1-5), title, detail}.
Titolo: ${title}
Testo: ${text.slice(0, 6000)}
Valuta: titoli, leggibilità, domande mancanti, collegamenti interni, inviti all'azione. In ordine di priorità.`;
  try {
    const { text: out, provider } = await llm(prompt);
    if (provider === "fallback" || !out) {
      return NextResponse.json(fallbackAnalysis(title, text));
    }
    try {
      const parsed = JSON.parse(out.replace(/```json|```/g, ""));
      return NextResponse.json({ ...parsed, provider, notice: "Analisi AI: da rivedere da una persona; le modifiche si applicano solo come bozza." });
    } catch {
      return NextResponse.json({ provider, issues: [{ priority: 1, title: "Analisi in testo libero", detail: out }], notice: "Analisi AI in testo libero." });
    }
  } catch (e) {
    return NextResponse.json({ error: `Errore del provider AI: ${(e as Error).message}` }, { status: 502 });
  }
}
