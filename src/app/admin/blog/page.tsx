import { requireSession } from "@/lib/admin-guard";
import { getPosts } from "@/lib/content";
import ContentForm from "@/components/admin/ContentForm";

export const dynamic = "force-dynamic";

export default async function BlogAdmin() {
  await requireSession(["AMMINISTRATORE", "REDATTORE"]);
  const posts = await getPosts(true);
  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-salvia-900">Blog</h1>
      <p className="mt-2 max-w-2xl text-feltro-700">
        Scrivi articoli, gestisci categorie e autori, salva bozze e programma la pubblicazione.
        Gli articoli creati con gli strumenti AI arrivano qui come bozze da rivedere.
        Dopo il salvataggio l&apos;articolo compare qui sotto; nel sito pubblico solo quelli pubblicati.
      </p>
      <h2 className="mt-8 font-display text-xl font-bold text-salvia-900">Articoli</h2>
      <ul className="mt-3 space-y-2">
        {posts.map((p) => (
          <li key={p.slug} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-feltro-200 bg-white px-4 py-3">
            <span><strong>{p.title}</strong> <span className="text-sm text-feltro-600">· {p.category} · {p.date} · {p.status ?? "PUBBLICATO"}</span></span>
            <a className="text-sm font-semibold text-salvia-700 underline" href={`/blog/${p.slug}`} target="_blank" rel="noreferrer">
              {p.status && p.status !== "PUBBLICATO" ? "Anteprima ↗" : "Vedi ↗"}
            </a>
          </li>
        ))}
      </ul>
      <h2 className="mt-8 font-display text-xl font-bold text-salvia-900">Nuovo articolo</h2>
      <div className="mt-3 max-w-2xl">
        <ContentForm entity="post" />
      </div>
    </div>
  );
}
