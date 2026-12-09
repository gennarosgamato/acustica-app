import { getSite } from "@/lib/content";
import Logo from "./Logo";

export default async function Footer() {
  const site = await getSite();
  return (
    <footer className="mt-16 bg-salvia-900 text-feltro-100">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-3">
        <div>
          <Logo onDark />
          <p className="mt-4 text-sm text-feltro-200">
            Miglioriamo il comfort acustico di ristoranti, bar, uffici e hotel: misuriamo, progettiamo, installiamo e verifichiamo.
          </p>
        </div>
        <nav aria-label="Link utili">
          <h2 className="font-display text-lg font-bold">Il sito</h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li><a className="hover:underline" href="/il-metodo">Il metodo in 5 passi</a></li>
            <li><a className="hover:underline" href="/rilievo-fonometrico">Rilievo fonometrico — 100 €</a></li>
            <li><a className="hover:underline" href="/lavori">Lavori realizzati</a></li>
            <li><a className="hover:underline" href="/zone">Zone servite</a></li>
            <li><a className="hover:underline" href="/chi-siamo">Chi siamo</a></li>
            <li><a className="hover:underline" href="/blog">Blog e guide</a></li>
          </ul>
        </nav>
        <div>
          <h2 className="font-display text-lg font-bold">Contatti</h2>
          <address className="mt-3 space-y-2 text-sm not-italic">
            <p><a className="hover:underline" href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a></p>
            <p><a className="hover:underline" href={`mailto:${site.email}`}>{site.email}</a></p>
            <p>{site.address}</p>
            <p>{site.hours}</p>
          </address>
          <p className="mt-4 text-sm">
            <a className="hover:underline" href="/privacy">Privacy</a> · <a className="hover:underline" href="/cookie">Cookie</a> · <a className="hover:underline" href="/admin">Area riservata</a>
          </p>
        </div>
      </div>
      <div className="border-t border-salvia-700 py-4 text-center text-xs text-feltro-200">
        © {new Date().getFullYear()} {site.name} — Nome provvisorio, logo e dominio si adatteranno al nome definitivo.
      </div>
    </footer>
  );
}
