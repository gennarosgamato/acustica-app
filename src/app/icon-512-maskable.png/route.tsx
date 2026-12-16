import { renderIcon } from "@/lib/icon-image";
export const dynamic = "force-static";

// Variante maskable: contenuto all'80% con margine di sicurezza.
export function GET() {
  return renderIcon(512, 0.8);
}
