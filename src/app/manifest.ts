import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Alessio Acustica",
    short_name: "Acustica",
    description:
      "Comfort acustico per ristoranti, bar, uffici e hotel: rilievo fonometrico, pannelli fonoassorbenti su misura, posa senza chiudere il locale.",
    start_url: "/",
    display: "standalone",
    background_color: "#faf8f4",
    theme_color: "#2f4029",
    lang: "it",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icon-512-maskable.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
