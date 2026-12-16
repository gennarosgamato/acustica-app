import { renderIcon } from "@/lib/icon-image";

// Stessa icona di apple-icon.tsx, servita anche con estensione .png:
// iOS la cerca così per "Aggiungi alla schermata Home".
export const dynamic = "force-static";

export function GET() {
  return renderIcon(180);
}
