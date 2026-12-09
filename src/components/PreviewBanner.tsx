// Banner mostrato in cima alle pagine pubbliche quando chi le visita sta
// guardando un contenuto NON pubblicato (anteprima): visibile solo a chi ha
// una sessione admin/redattore valida. Senza sessione i contenuti non
// pubblicati restano 404, quindi questo banner non arriva mai al pubblico.
export default function PreviewBanner({ kind }: { kind: string }) {
  return (
    <div
      role="status"
      className="mb-6 rounded-xl border-2 border-dashed border-amber-500 bg-amber-50 px-4 py-3"
    >
      <p className="font-semibold text-amber-900">
        Anteprima — {kind} non pubblicata
      </p>
      <p className="mt-1 text-sm text-amber-800">
        La vedi solo perché sei collegato al pannello. I visitatori del sito
        non la vedono: per loro questa pagina non esiste finché non la
        pubblichi.{" "}
        <a className="font-semibold underline" href="/admin">
          Torna al pannello
        </a>
      </p>
    </div>
  );
}
