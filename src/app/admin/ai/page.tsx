import { requireSession } from "@/lib/admin-guard";
import AiTools from "@/components/admin/AiTools";

export const dynamic = "force-dynamic";

export default async function AiPage() {
  await requireSession(["AMMINISTRATORE", "REDATTORE"]);
  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-salvia-900">Strumenti AI</h1>
      <p className="mt-2 max-w-2xl text-feltro-700">
        Crea bozze di articoli, analizza una pagina e ricevi il report mensile. Niente viene pubblicato in automatico:
        ogni risultato è una bozza da rivedere da una persona. Se non è configurata una chiave LLM, il pannello usa
        il generatore strutturato interno e lo dichiara chiaramente.
      </p>
      <div className="mt-6">
        <AiTools />
      </div>
    </div>
  );
}
