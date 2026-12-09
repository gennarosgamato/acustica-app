# Alessio Acustica — sito vetrina, CMS e backend

Sito multipagina in italiano per il comfort acustico di ristoranti, bar, uffici e hotel.
Vetrina pubblica (SEO, mobile-first), pannello di gestione (CMS) e backend con database.
Il nome "Alessio Acustica" è provvisorio: logo, dominio e testi si adattano al nome definitivo.

## Stack e perché

| Parte | Tecnologia | Perché |
|---|---|---|
| Sito + pannello | Next.js 15 (App Router), TypeScript, React 19 | Un solo progetto per vetrina e CMS; rendering server per SEO e velocità |
| Stili | Tailwind CSS | Design system coerente, mobile-first |
| Backend | API Routes / Server Actions di Next.js (Node.js) | Backend Node.js come da preferenza del brief, senza un secondo server da gestire |
| Database | PostgreSQL + Prisma | Preferenza del brief; schema tipizzato e migrazioni tracciate |
| Auth pannello | Cookie firmato HMAC + bcrypt | Semplice, senza servizi esterni; ruoli Amministratore / Redattore / Commerciale |
| Strumenti AI | OpenAI o Anthropic (configurabile via env) + generatore strutturato di fallback | Se la chiave manca, il pannello lo dichiara e usa bozze interne, mai finti risultati AI |
| Hosting consigliato | Vercel (regione EU) + Postgres in UE (es. Neon `eu-central-1`) | Dati in UE (GDPR), deploy automatico da GitHub, backup del database inclusi nel piano Postgres |

## Avvio locale

```bash
cp .env.example .env.local   # compila DATABASE_URL e ADMIN_SECRET
docker compose up -d         # Postgres locale (oppure usa un Postgres in cloud)
npm install
npx prisma generate          # genera il client Prisma (scarica i binari da binaries.prisma.sh: serve rete)
npx prisma db push
npm run prisma:seed
npm run dev                  # http://localhost:3000
```

> Nota: `npm install` prova già a eseguire `prisma generate` da solo; se in
> un ambiente senza accesso a `binaries.prisma.sh` la generazione non riesce,
> il sito parte comunque con i contenuti di default e il salvataggio dei lead
> in fallback locale — ma per usare il CMS con database serve un ambiente in
> cui `npx prisma generate` va a buon fine.

Pannello: http://localhost:3000/admin

### Credenziali demo (primo accesso, da cambiare subito)

| Ruolo | Email | Password |
|---|---|---|
| Amministratore | admin@acustica.local | admin123 |
| Redattore | redazione@acustica.local | redazione123 |
| Commerciale | commerciale@acustica.local | commerciale123 |

## Variabili d'ambiente

Vedi `.env.example`. Obbligatorie: `DATABASE_URL`, `ADMIN_SECRET`, `NEXT_PUBLIC_SITE_URL`.
Facoltative: `OPENAI_API_KEY` o `ANTHROPIC_API_KEY` (strumenti AI), `NEXT_PUBLIC_PHONE`,
`NEXT_PUBLIC_WHATSAPP`, `NEXT_PUBLIC_EMAIL`, `RESEND_API_KEY` + `NOTIFY_EMAIL` (+ `NOTIFY_FROM`)
per le notifiche email delle nuove richieste. `BLOB_READ_WRITE_TOKEN` viene impostato
automaticamente da Vercel quando lo store Blob "acustica-allegati" è collegato al progetto.

Senza `DATABASE_URL` il sito funziona comunque con i contenuti di default
(`src/lib/data.ts`) e le richieste del form vengono salvate in `data/leads-fallback.json`
(fallback documentato, da non usare in produzione).

## Struttura

```
src/app/            pagine pubbliche (home, problema, riverbero, metodo, rilievo,
                    contatti, faq, privacy, cookie) + route dinamiche
  soluzioni/[slug]  3 soluzioni: soffitto, parete, su misura
  settori/[slug]    4 settori: ristoranti, bar, uffici, hotel
  lavori/[slug]     casi studio con misure prima/dopo
  zone/[slug]       una pagina per città
  blog/[slug]       articoli
  admin/            pannello: dashboard, pagine/landing, blog, lavori,
                    FAQ/recensioni/zone, richieste, strumenti AI, impostazioni
  api/leads         salvataggio richieste (honeypot + rate limit, niente CAPTCHA) + upload allegati su Blob
  api/ai/*          genera articolo, analizza pagina, report mensile
  api/admin/*       gestione richieste (filtri, CSV, Excel, download allegati) e contenuti (con Revision)
  sitemap.ts robots.ts  SEO tecnica
src/components/     Header, Footer, StickyBar (Chiama/WhatsApp/Rilievo),
                    CookieBanner, LeadForm, Logo (SVG "A · Onda smorzata")
src/lib/            data.ts (contenuti di default), seo.ts, prisma.ts,
                    auth.ts, ai.ts, leads.ts, ratelimit.ts
prisma/             schema.prisma, seed.ts
```

## Uso del pannello (`/admin`)

- **Dashboard**: richieste nuove, articoli, lavori, promemoria.
- **Pagine e landing**: modifica testi, foto, sezioni e dati SEO; crea landing
  componendo sezioni (hero, vantaggi, metodo, prima/dopo, galleria, recensioni,
  offerta, FAQ, form) dal compositore del pannello, senza scrivere JSON.
  Le landing pubblicate sono visibili a /landing/nome-landing e in sitemap.
  Ogni salvataggio crea una versione (tabella `Revision`).
- **Anteprima**: pagine, landing, articoli e lavori si salvano come bozza e si
  vedono in anteprima solo da chi è collegato al pannello (banner "Anteprima");
  senza login le bozze restano invisibili e non finiscono su Google.
- **Blog**: articoli, categorie, autori, bozze e pubblicazione programmata
  (`status` + `publishAt`).
- **Lavori**: casi con foto e misure prima/dopo (tempo di riverbero in secondi).
- **FAQ, recensioni, zone**: aggiungi, modifica, riordina. Le recensioni devono
  essere reali e verificabili: quelle presenti ora sono esempi.
- **Richieste**: stati Nuova / Contattato / Sopralluogo fissato / Preventivo
  inviato / Acquisita / Persa, note interne, ricerca, filtri, export CSV o Excel (.xlsx),
  allegati scaricabili dal pannello. Ogni nuova richiesta invia anche un'email di notifica
  quando Resend è configurato (vedi sotto).
  Statistiche semplici per pagina di provenienza nel report mensile.
- **Strumenti AI**: crea articolo da argomento + parola chiave; analizza pagina
  (miglioramenti in ordine di priorità, applicabili come bozza); report mensile
  (pagine da aggiornare). **Niente viene pubblicato in automatico.**
- **Impostazioni**: telefono, WhatsApp, email, indirizzo, orari e social in un
  solo punto, aggiornati ovunque.

## SEO, accessibilità e privacy

- Ogni pagina ha titolo, descrizione, canonical, Open Graph e JSON-LD
  (Organization, Service, FAQPage, Article, BreadcrumbList) unici; sitemap e robots.
- HTML semantico, contrasti della palette Feltro/Salvia verificati per WCAG 2.2 AA,
  focus visibile, `aria-label`, skip-link, immagini con testo alternativo.
- GDPR: banner cookie (solo tecnici di default), pagine Privacy e Cookie,
  dati su server in UE, form con consenso esplicito.
- Anti-spam senza CAPTCHA a immagini: campo honeypot + rate limiting per IP.
- Target: Lighthouse ≥ 95 (Performance, Accessibilità, Best Practices, SEO);
  da verificare con `npx lighthouse` dopo il deploy con contenuti e foto reali.

## Notifiche email (Resend) e allegati (Vercel Blob)

- **Notifiche nuove richieste**: ogni richiesta salvata invia un'email a `NOTIFY_EMAIL`
  (uno o più indirizzi separati da virgola) con mittente `NOTIFY_FROM`, oggetto
  "Nuova richiesta: <nome> — <tipo locale>" e tutti i dati, più il link al pannello.
  L'invio è non bloccante (dopo la risposta) e non fa mai fallire il salvataggio.
  Setup: account gratuito su https://resend.com → crea una API key → su Vercel
  imposta `RESEND_API_KEY` e `NOTIFY_EMAIL` (Production + Preview). Senza queste
  variabili le richieste si salvano comunque e la notifica viene saltata (log).
  Per usare un mittente con il dominio definitivo serve un dominio verificato su
  Resend; il mittente di default `onboarding@resend.dev` funziona solo per test.
- **Allegati**: planimetrie e foto del form (solo immagini e PDF, max 10 MB) vengono
  caricati sullo store Vercel Blob privato "acustica-allegati" (regione Francoforte,
  piano gratuito: 1 GB storage, 10 GB transfer) in `allegati/<id-richiesta>/<file>`
  e salvati nel lead come `attachmentUrl` + `attachmentName`. Lo store è privato:
  nessun URL pubblico; il download passa da `/api/admin/leads/[id]/attachment`,
  solo per amministratore e commerciale. Se il Blob non è configurato, la richiesta
  si salva comunque senza allegato (log di avviso).
- **Export**: dalla pagina Richieste, "Esporta CSV" o "Esporta Excel" (vero file
  `.xlsx` con intestazioni in grassetto e date in formato italiano).

## Deploy (Vercel + Neon, consigliato)

1. Crea un database Postgres in UE (es. Neon, regione `eu-central-1`) e copia la
   `DATABASE_URL`.
2. Su Vercel importa il repo, imposta la regione UE e le variabili d'ambiente
   (stesse di `.env.example`).
3. Dopo il primo deploy: `npx prisma db push` (o le migrazioni) e `npm run prisma:seed`
   da locale con la `DATABASE_URL` di produzione, oppure via Vercel CLI.
4. Cambia subito le password seed e imposta un `ADMIN_SECRET` lungo e casuale.
5. Collega il dominio definitivo e aggiorna `NEXT_PUBLIC_SITE_URL`.

## Backup e sicurezza

- **Database**: backup automatici del provider Postgres (Neon: point-in-time
  recovery sul piano a pagamento; in alternativa `pg_dump` schedulato).
- **Codice**: ogni modifica è un commit su GitHub (vedi sotto); per tornare a una
  versione precedente basta un `git revert` o un nuovo deploy del commit precedente.
- **Segreti**: mai committati (`.env*` in `.gitignore`); le password seed sono
  solo per il primo accesso in sviluppo.
- **Aggiornamenti**: `npm update` periodico + `npm audit`; assistenza mensile
  consigliata per aggiornamenti, backup e monitoraggio.

## Fasi, tempi e costi stimati (proposta, da confermare col cliente)

| Fase | Contenuto | Durata stimata |
|---|---|---|
| 1. Struttura e design | Questo progetto: vetrina, CMS, backend, SEO tecnica | 2–3 settimane |
| 2. Contenuti reali | Testi definitivi e foto dei lavori forniti dal cliente | 1–2 settimane |
| 3. Rifinitura e test | Lighthouse, accessibilità, test form e pannello, formazione | 1 settimana |
| 4. Pubblicazione | Dominio, deploy, scheda Google Business Profile | 1 settimana |

**Costi ricorrenti stimati (mensili)**: hosting Vercel ~0–20 €, Postgres Neon ~0–20 €,
servizi AI a consumo (pochi euro al mese per l'uso del pannello), email/notifiche ~0–10 €.
Totale indicativo: **10–50 €/mese**. Sviluppo una tantum e assistenza mensile: da
quotare a parte, per fase, come richiesto dal brief.

**Non inclusi**: testi definitivi e foto dei lavori (li fornisce il cliente),
scheda Google Business Profile e campagne pubblicitarie (proposta separata).

## Consegna e versionamento

Codice sorgente di proprietà del cliente, nel repo
[gennarosgamato/acustica-app](https://github.com/gennarosgamato/acustica-app)
(branch `master`). Ogni modifica è tracciata da commit GitHub; per tornare
indietro: `git revert <commit>` o deploy di un commit precedente da Vercel.
