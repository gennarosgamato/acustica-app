// Contenuti di default del sito (italiano, tono diretto come da brief).
// Questi dati sono il fallback quando il database non è raggiungibile e la
// base di partenza da importare nel CMS. I casi studio e le recensioni sono
// ESEMPI chiaramente etichettati: vanno sostituiti con lavori e clienti reali.
export const SITE = {
  name: "Alessio Acustica",
  claim: "Sale più silenziose, clienti che restano.",
  phone: "+39 333 000 0000",
  whatsapp: "393330000000",
  email: "info@alessioacustica.it",
  address: "Zona servita — sopralluoghi in tutta l'area",
  hours: "Lun–Ven 9:00–18:00",
  url: "https://www.alessioacustica.it",
};

export type Solution = {
  slug: string;
  title: string;
  short: string;
  body: string[];
  benefits: string[];
  seoTitle: string;
  seoDescription: string;
};

export const SOLUTIONS: Solution[] = [
  {
    slug: "pannelli-a-soffitto",
    title: "Pannelli fonoassorbenti a soffitto",
    short: "Riducono il riverbero dall'alto, dove il rumore si accumula. Ideali per sale ampie.",
    body: [
      "Il soffitto è la superficie più grande di una sala e quella che rimanda più rumore. I pannelli a soffitto assorbono il suono prima che rimbalzi da una parete all'altra.",
      "Li progettiamo in base alle misure del rilievo fonometrico: numero, posizione e spessore dipendono da quanto riverbero c'è da togliere, non da una tabella generica.",
      "Installazione rapida, senza chiudere il locale: lavoriamo in orari concordati, anche di notte o nei giorni di chiusura.",
    ],
    benefits: ["Riverbero ridotto in modo misurabile", "Nessuna chiusura del locale", "Finiture in tinta con la sala", "Materiali lavabili e sicuri"],
    seoTitle: "Pannelli fonoassorbenti a soffitto | Alessio Acustica",
    seoDescription: "Pannelli a soffitto per ridurre il riverbero in ristoranti, bar, uffici e hotel. Progetto su misura dopo rilievo fonometrico, posa senza chiudere il locale.",
  },
  {
    slug: "pannelli-decorativi-a-parete",
    title: "Pannelli decorativi a parete",
    short: "Assorbono il rumore e arredano. Tessuti, legno, stampe: si vedono, ma non sembrano pannelli.",
    body: [
      "Non tutti vogliono un soffitto tecnico. I pannelli a parete uniscono assorbimento acustico e arredo: tessuti, legno, forme e stampe scelte insieme a te.",
      "Sono la soluzione giusta quando la sala è già bella e non vuoi rovinarla: diventano quadri, rivestimenti, elementi di design.",
      "Come per ogni intervento, prima misuriamo: il numero e la posizione dei pannelli si decidono sui dati del rilievo, non a occhio.",
    ],
    benefits: ["Design su misura per la sala", "Tessuti e finiture naturali", "Posa veloce e pulita", "Si possono spostare e integrare"],
    seoTitle: "Pannelli acustici decorativi a parete | Alessio Acustica",
    seoDescription: "Pannelli fonoassorbenti decorativi a parete: riducono il rumore e arredano la sala. Tessuti, legno e stampe su misura.",
  },
  {
    slug: "soluzioni-su-misura",
    title: "Soluzioni acustiche su misura",
    short: "Sale strane, soffitti alti, vetrate ovunque: progettiamo l'intervento sul tuo locale, non su un catalogo.",
    body: [
      "Ogni locale ha la sua acustica: soffitti alti, vetri, pietra, sale a L. Le soluzioni a catalogo non bastano e spesso si spreca materiale dove non serve.",
      "Partiamo dal rilievo fonometrico, simuliamo l'effetto dei pannelli e ti mostriamo prima quanto riverbero toglieremo. Poi progettiamo, installiamo e verifichiamo con una seconda misura.",
      "Se il risultato non è quello promesso, lo diciamo prima di iniziare: preferiamo un cliente che sa cosa aspettarsi.",
    ],
    benefits: ["Progetto basato sulle misure reali", "Simulazione dell'effetto prima dei lavori", "Verifica finale con seconda misura", "Adatto a sale difficili e grandi volumi"],
    seoTitle: "Soluzioni acustiche su misura | Alessio Acustica",
    seoDescription: "Progetti acustici su misura per sale difficili: rilievo fonometrico, simulazione, posa e verifica finale con misure prima e dopo.",
  },
];

export type Sector = {
  slug: string;
  title: string;
  short: string;
  problem: string;
  body: string[];
  seoTitle: string;
  seoDescription: string;
};

export const SECTORS: Sector[] = [
  {
    slug: "ristoranti-e-pizzerie",
    title: "Ristoranti e pizzerie",
    short: "Clienti che non riescono a parlare e recensioni che ne risentono.",
    problem: "Sala piena, piatti, voci: in un ristorante rumoroso si alza la voce, si mangia in fretta e non si torna.",
    body: [
      "In sala il rumore cresce con i coperti: più persone parlano, più tutti alzano la voce. Il risultato è una sala stancante, dove non si conversa e si resta meno.",
      "Con il trattamento acustico il livello sonoro scende e il tempo di riverbero si accorcia: si parla a voce normale anche a sala piena.",
      "Lavoriamo senza chiudere il locale e verifichiamo il risultato con una misura prima e dopo.",
    ],
    seoTitle: "Insonorizzazione ristoranti e pizzerie | Alessio Acustica",
    seoDescription: "Riduci il rumore in sala: pannelli fonoassorbenti per ristoranti e pizzerie. Rilievo a 100 €, posa senza chiudere, verifica con misure.",
  },
  {
    slug: "bar-e-locali",
    title: "Bar e locali",
    short: "Ore di punta rumorose e personale affaticato a fine turno.",
    problem: "Musica, voci, bicchieri: nelle ore di punta il bar diventa un ambiente difficile per clienti e personale.",
    body: [
      "Il personale che lavora 8 ore in un ambiente rumoroso arriva stanco a fine turno. E i clienti che non si sentono parlare ordinano di meno e vanno via prima.",
      "Interveniamo su soffitto e pareti con pannelli che tolgono riverbero senza togliere atmosfera: il locale resta vivo, ma si riesce a parlare.",
      "Posa in orari concordati, anche di notte, per non perdere incassi.",
    ],
    seoTitle: "Comfort acustico per bar e locali | Alessio Acustica",
    seoDescription: "Pannelli fonoassorbenti per bar e locali: meno rumore nelle ore di punta, personale meno affaticato, clienti che restano di più.",
  },
  {
    slug: "uffici",
    title: "Uffici e open space",
    short: "Poca concentrazione e telefonate disturbate.",
    problem: "In open space ogni telefonata disturba chi lavora vicino e ogni conversazione diventa rumore di fondo.",
    body: [
      "Il rumore in ufficio non è solo fastidio: abbassa la concentrazione e alza lo stress. Le telefonate in viva voce e le riunioni improvvisate peggiorano tutto.",
      "Con pannelli a soffitto e divisori fonoassorbenti si riduce il riverbero e si crea privacy acustica tra le postazioni.",
      "Interventi rapidi, anche nel weekend, per non fermare il lavoro.",
    ],
    seoTitle: "Acustica per uffici e open space | Alessio Acustica",
    seoDescription: "Migliora l'acustica di uffici e open space: pannelli fonoassorbenti, più concentrazione e telefonate senza disturbi.",
  },
  {
    slug: "hotel",
    title: "Hotel: sale ristorante e congressi",
    short: "Comfort percepito basso ed eventi poco riusciti.",
    problem: "Una sala congressi che rimbomba rovina una presentazione. Un ristorante d'hotel rumoroso rovina una cena.",
    body: [
      "Negli hotel l'acustica si sente ovunque: sala ristorante, sale congressi, hall. È una di quelle cose che gli ospiti notano senza saper dire perché.",
      "Trattiamo sale ristorante e congressi con pannelli discreti, anche decorativi, e verifichiamo il risultato con misure prima e dopo.",
      "Lavoriamo a fasi, per non chiudere le sale durante gli eventi già prenotati.",
    ],
    seoTitle: "Acustica per hotel: sale ristorante e congressi | Alessio Acustica",
    seoDescription: "Comfort acustico per hotel: pannelli fonoassorbenti per sale ristorante e congressi, posa a fasi senza chiudere le sale.",
  },
];

export type Work = {
  slug: string;
  title: string;
  sector: string;
  city: string;
  // Possono essere nulli per i lavori inseriti dal CMS senza misure.
  beforeRt: number | null;
  afterRt: number | null;
  beforeDb?: number | null;
  afterDb?: number | null;
  summary: string;
  body: string;
  example: boolean;
  // Presente solo per i lavori letti dal DB: false = bozza (anteprima).
  published?: boolean;
};

export const WORKS: Work[] = [
  {
    slug: "ristorante-esempio-1",
    title: "Ristorante, sala da 120 coperti — caso di esempio",
    sector: "Ristoranti e pizzerie",
    city: "Catania (esempio)",
    beforeRt: 1.8,
    afterRt: 0.7,
    summary: "Sala rumorosa a pranzo e cena: i clienti alzavano la voce e le recensioni parlavano di confusione.",
    body: "Esempio di caso studio da sostituire con un lavoro reale. Dopo il rilievo abbiamo installato pannelli a soffitto e a parete in due notti, senza chiudere il locale. La misura finale ha mostrato un tempo di riverbero passato da 1,8 a 0,7 secondi.",
    example: true,
  },
  {
    slug: "bar-esempio-1",
    title: "Bar con dehors interno — caso di esempio",
    sector: "Bar e locali",
    city: "Catania (esempio)",
    beforeRt: 1.5,
    afterRt: 0.6,
    summary: "Ore di punta invivibili: musica e voci si sommavano e il personale faticava a prendere gli ordini.",
    body: "Esempio di caso studio da sostituire con un lavoro reale. Pannelli decorativi a parete e controsoffitto parziale. Verifica finale con fonometro: riverbero da 1,5 a 0,6 secondi.",
    example: true,
  },
  {
    slug: "ufficio-esempio-1",
    title: "Open space, 40 postazioni — caso di esempio",
    sector: "Uffici",
    city: "Catania (esempio)",
    beforeRt: 1.2,
    afterRt: 0.5,
    summary: "Telefonate disturbate e poca concentrazione: in open space ogni voce arrivava a tutte le postazioni.",
    body: "Esempio di caso studio da sostituire con un lavoro reale. Pannelli a soffitto tra le postazioni e divisori fonoassorbenti. Riverbero da 1,2 a 0,5 secondi.",
    example: true,
  },
];

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  body: string[];
  category: string;
  author: string;
  date: string;
  seoTitle: string;
  seoDescription: string;
  // Stato CMS (solo per le righe lette dal database; i default sono pubblicati).
  status?: string;
};

export const POSTS: Post[] = [
  {
    slug: "cos-e-il-riverbero",
    title: "Cos'è il riverbero (e perché la tua sala è rumorosa)",
    excerpt: "Il riverbero è il suono che rimbalza sulle pareti. Spiegato in parole semplici, con un esempio che puoi provare subito.",
    body: [
      "Batti le mani in una stanza vuota: senti un'eco. Quella è il riverbero, il suono che continua a rimbalzare tra pareti, soffitto e pavimento.",
      "In una sala con tavoli, vetri e pietra il riverbero è alto: ogni voce si somma alle altre e il rumore cresce da solo. Non è questione di volume, ma di quanto il suono resta in aria.",
      "Il tempo di riverbero si misura in secondi. In un ristorante dovrebbe stare intorno a 0,6–0,8 secondi: sopra 1 secondo parlare diventa faticoso.",
      "I pannelli fonoassorbenti assorbono parte del suono invece di rimandarlo indietro. Meno rimbalzi, meno rumore, conversazioni normali.",
    ],
    category: "Riverbero",
    author: "Alessio Acustica",
    date: "2026-11-20",
    seoTitle: "Cos'è il riverbero e perché la sala è rumorosa | Alessio Acustica",
    seoDescription: "Il riverbero spiegato in parole semplici: cos'è, come si misura e perché rende rumorosi ristoranti, bar e uffici.",
  },
  {
    slug: "quanto-costa-insonorizzare-ristorante",
    title: "Quanto costa insonorizzare un ristorante?",
    excerpt: "Dipende da metratura, soffitto e riverbero di partenza. Ecco come si arriva a un preventivo serio.",
    body: [
      "Non esiste un prezzo al metro che valga per tutti: due sale da 100 mq possono avere bisogno di interventi molto diversi.",
      "Quello che conta è il rilievo fonometrico: misuriamo il riverbero e il rumore, poi calcoliamo quanti pannelli servono e dove. Il rilievo costa 100 € e la cifra viene scalata dal preventivo se procedi.",
      "Un preventivo serio ti dice tre cose: quanto riverbero toglieremo, quanto costerà, in quanto tempo. Se un preventivo non ti dice la prima, diffida.",
      "Chiedi sempre la verifica finale: una seconda misura dopo la posa dimostra che il lavoro ha funzionato.",
    ],
    category: "Guide",
    author: "Alessio Acustica",
    date: "2026-11-27",
    seoTitle: "Quanto costa insonorizzare un ristorante? | Alessio Acustica",
    seoDescription: "Il costo di un intervento acustico in un ristorante dipende dal rilievo. Ecco come si calcola e cosa deve contenere un preventivo.",
  },
  {
    slug: "recensioni-negative-rumore",
    title: "Le recensioni negative parlano di rumore? Ecco cosa fare",
    excerpt: "Quando i clienti scrivono 'troppo rumoroso', il problema non è il volume della musica: è l'acustica della sala.",
    body: [
      "Leggi le recensioni del tuo locale: se compare la parola 'rumoroso', 'confusione' o 'non si riusciva a parlare', il problema è acustico, non di gestione.",
      "Il rumore fa due danni: i clienti restano meno e tornano meno. E ogni recensione negativa ne porta altre.",
      "La soluzione non è abbassare la musica: è togliere riverbero. Con un intervento mirato la sala resta viva, ma si torna a conversare.",
      "Il primo passo è il rilievo fonometrico: 100 €, scalati dal preventivo, e una misura oggettiva di quanto rumore c'è davvero.",
    ],
    category: "Ristoranti",
    author: "Alessio Acustica",
    date: "2026-12-02",
    seoTitle: "Recensioni negative per il rumore? Cosa fare | Alessio Acustica",
    seoDescription: "Se le recensioni dicono che il locale è rumoroso, il problema è l'acustica. Ecco come intervenire: rilievo, pannelli, verifica.",
  },
];

export type FaqItem = { q: string; a: string; page?: string };
export type ReviewItem = { author: string; business?: string; text: string; rating: number };
export type ZoneItem = { slug: string; city: string; text: string };

export const FAQS: FaqItem[] = [
  { q: "Quanto costa il rilievo fonometrico?", a: "100 €. Se poi procedi con i lavori, la cifra viene scalata dal preventivo: in pratica il rilievo non ti costa nulla." },
  { q: "Dovete chiudere il locale per installare i pannelli?", a: "No. Lavoriamo in orari concordati, anche di notte o nei giorni di chiusura, per non farti perdere incassi." },
  { q: "Quanto tempo ci vuole?", a: "Il rilievo dura circa un'ora. La posa dipende dalla sala: spesso bastano una o due notti." },
  { q: "Come faccio a sapere se ha funzionato?", a: "Facciamo una seconda misura dopo la posa e ti mostriamo il tempo di riverbero prima e dopo. Numeri, non impressioni." },
  { q: "I pannelli si vedono?", a: "Dipende da te: ci sono pannelli tecnici a soffitto, quasi invisibili, e pannelli decorativi a parete che arredano la sala." },
  { q: "In quanto tempo mi rispondete?", a: "Entro 1 giorno lavorativo dalla richiesta. Se hai fretta, chiamaci o scrivici su WhatsApp." },
];

export const ZONES: ZoneItem[] = [
  { slug: "catania", city: "Catania", text: "Sopralluoghi e installazioni a Catania e provincia. I casi studio di esempio in questa pagina vanno sostituiti con lavori reali in città." },
  { slug: "acireale", city: "Acireale", text: "Interventi ad Acireale e nei comuni vicini, per ristoranti, bar e uffici." },
  { slug: "taormina", city: "Taormina", text: "Hotel, ristoranti e sale congressi a Taormina: interventi discreti, anche in alta stagione, a fasi." },
  { slug: "siracusa", city: "Siracusa", text: "Ristoranti, bar e uffici a Siracusa e provincia." },
];

// Recensioni di ESEMPIO: da sostituire con recensioni reali e verificabili.
export const REVIEWS: ReviewItem[] = [
  { author: "Titolare di ristorante (esempio)", text: "Dopo l'intervento si parla a voce normale anche a sala piena. I clienti se ne accorgono.", rating: 5 },
  { author: "Gestore di bar (esempio)", text: "Posa di notte, zero giorni chiusi. Il personale a fine turno è meno stanco.", rating: 5 },
  { author: "Responsabile ufficio (esempio)", text: "Le telefonate non disturbano più chi lavora vicino. Concentrazione tornata normale.", rating: 5 },
];

export const METHOD_STEPS = [
  { n: 1, title: "Misura", text: "Rilievo fonometrico nel tuo locale: rumore e riverbero misurati con fonometro professionale." },
  { n: 2, title: "Analisi", text: "Leggiamo i dati e ti diciamo quanto riverbero c'è da togliere e dove." },
  { n: 3, title: "Progetto", text: "Disegniamo l'intervento: pannelli, posizioni, materiali, preventivo chiaro." },
  { n: 4, title: "Posa", text: "Installiamo in orari concordati, senza chiudere il locale." },
  { n: 5, title: "Verifica", text: "Seconda misura dopo la posa: il risultato si vede in numeri, prima e dopo." },
];

export function getSolution(slug: string) {
  return SOLUTIONS.find((s) => s.slug === slug);
}
export function getSector(slug: string) {
  return SECTORS.find((s) => s.slug === slug);
}
export function getWork(slug: string) {
  return WORKS.find((w) => w.slug === slug);
}
export function getPost(slug: string) {
  return POSTS.find((p) => p.slug === slug);
}
export function getZone(slug: string) {
  return ZONES.find((z) => z.slug === slug);
}
