export async function GET() {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="#2f4029"/><text x="80" y="300" font-family="Georgia, serif" font-size="72" font-weight="700" fill="#f3efe7">Alessio Acustica</text><text x="80" y="370" font-family="Georgia, serif" font-size="36" fill="#c6d4ba">Sale più silenziose, clienti che restano.</text><path d="M80 450 Q200 410 320 450 T560 450 T800 450 T1040 450" fill="none" stroke="#a3b892" stroke-width="6" stroke-linecap="round"/></svg>`;
  return new Response(svg, { headers: { "Content-Type": "image/svg+xml", "Cache-Control": "public, max-age=86400" } });
}
