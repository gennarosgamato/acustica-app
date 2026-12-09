// Strumenti AI del pannello.
// Chiama un provider LLM configurabile via env (OpenAI o Anthropic).
// Se nessuna chiave è configurata, NON finge una chiamata riuscita: usa un
// generatore strutturato di fallback, chiaramente etichettato come bozza da
// rivedere, e lo dichiara nella risposta (provider: "fallback").
export type AiProvider = "openai" | "anthropic" | "fallback";

export function activeProvider(): AiProvider {
  if (process.env.OPENAI_API_KEY) return "openai";
  if (process.env.ANTHROPIC_API_KEY) return "anthropic";
  return "fallback";
}

async function callOpenAI(prompt: string): Promise<string> {
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "Sei un copywriter italiano esperto di acustica ambientale per ristoranti, bar, uffici e hotel. Scrivi in italiano, tono diretto e semplice." },
        { role: "user", content: prompt },
      ],
      temperature: 0.7,
    }),
  });
  if (!res.ok) throw new Error(`OpenAI: ${res.status}`);
  const json = await res.json();
  return json.choices?.[0]?.message?.content ?? "";
}

async function callAnthropic(prompt: string): Promise<string> {
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "x-api-key": process.env.ANTHROPIC_API_KEY ?? "",
      "anthropic-version": "2023-06-01",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "claude-sonnet-5-5",
      max_tokens: 4000,
      system: "Sei un copywriter italiano esperto di acustica ambientale per ristoranti, bar, uffici e hotel. Scrivi in italiano, tono diretto e semplice.",
      messages: [{ role: "user", content: prompt }],
    }),
  });
  if (!res.ok) {
    const detail = (await res.text().catch(() => "")).slice(0, 300);
    throw new Error(`Anthropic: ${res.status}${detail ? ` — ${detail}` : ""}`);
  }
  const json = await res.json();
  return json.content?.map((b: { text?: string }) => b.text ?? "").join("") ?? "";
}

export async function llm(prompt: string): Promise<{ text: string; provider: AiProvider }> {
  const provider = activeProvider();
  if (provider === "openai") return { text: await callOpenAI(prompt), provider };
  if (provider === "anthropic") return { text: await callAnthropic(prompt), provider };
  return { text: "", provider: "fallback" };
}

// Generatore strutturato di fallback: bozza onesta, mai presentata come AI.
export function fallbackArticle(topic: string, keyword: string) {
  return {
    provider: "fallback" as const,
    notice:
      "Bozza generata dal modello strutturato interno (nessuna chiave LLM configurata). Da rivedere e arricchire con dati reali prima della pubblicazione.",
    title: `${topic}: cosa sapere prima di intervenire`,
    seoTitle: `${topic} | Alessio Acustica`,
    seoDescription: `${topic}: spiegazione semplice e cosa fare. Parola chiave: ${keyword}. Rilievo fonometrico a 100 €, scalati dal preventivo.`,
    body: [
      `Il problema: ${topic.toLowerCase()} rende la sala rumorosa e faticosa. I clienti alzano la voce, il personale si stanca, le recensioni ne risentono.`,
      "La causa più comune è il riverbero: il suono rimbalza su pareti, soffitto e vetri invece di essere assorbito. Non è questione di volume, ma di quanto il suono resta in aria.",
      "La soluzione parte sempre dalla misura: con il rilievo fonometrico (100 €, scalati dal preventivo) sappiamo quanto riverbero c'è e dove intervenire.",
      "L'intervento tipico usa pannelli fonoassorbenti a soffitto o a parete, installati senza chiudere il locale. Alla fine una seconda misura verifica il risultato in numeri.",
      "Se la tua sala ha questo problema, richiedi il rilievo: ti rispondiamo entro 1 giorno lavorativo.",
    ],
    faqs: [
      { q: `Quanto costa intervenire su ${topic.toLowerCase()}?`, a: "Dipende dalle misure del rilievo. Il rilievo costa 100 € e viene scalato dal preventivo se procedi." },
      { q: "Dovete chiudere il locale?", a: "No: lavoriamo in orari concordati, anche di notte." },
    ],
    altTexts: [
      `Fonometro durante il rilievo per ${keyword}`,
      `Pannelli fonoassorbenti installati — ${keyword}`,
    ],
  };
}

export function fallbackAnalysis(pageTitle: string, pageText: string) {
  const issues: { priority: number; title: string; detail: string }[] = [
    { priority: 1, title: "Aggiungi una risposta diretta in apertura", detail: "Le prime due frasi devono rispondere alla domanda principale della pagina: aiuta Google e i motori AI a citarti." },
    { priority: 2, title: "Verifica titolo e descrizione SEO", detail: "Titolo unico sotto i 60 caratteri, descrizione sotto i 155, con la parola chiave principale." },
    { priority: 3, title: "Aggiungi una FAQ specifica", detail: "Una domanda reale dei clienti con risposta breve aumenta la possibilità di apparire nelle risposte AI." },
    { priority: 4, title: "Collega altre pagine del sito", detail: "Almeno 2 link interni verso soluzioni, settori o lavori correlati." },
    { priority: 5, title: "Rafforza l'invito all'azione", detail: "Chiudi ogni sezione con 'Richiedi il rilievo': il rilievo a 100 € è l'offerta che converte." },
  ];
  return {
    provider: "fallback" as const,
    notice: "Analisi generata dal controllo strutturato interno (nessuna chiave LLM configurata). Da rivedere da una persona.",
    page: pageTitle,
    wordCount: pageText.split(/\s+/).filter(Boolean).length,
    issues,
  };
}
