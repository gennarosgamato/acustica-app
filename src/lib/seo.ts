import type { Metadata } from "next";
import { SITE } from "./data";

export function pageMeta(opts: {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
}): Metadata {
  const url = `${SITE.url}${opts.path}`;
  return {
    title: opts.title,
    description: opts.description,
    alternates: { canonical: url },
    openGraph: {
      title: opts.title,
      description: opts.description,
      url,
      siteName: SITE.name,
      locale: "it_IT",
      type: "website",
      images: [{ url: opts.ogImage ?? `${SITE.url}/og-default.svg`, width: 1200, height: 630, alt: SITE.name }],
    },
    twitter: { card: "summary_large_image", title: opts.title, description: opts.description },
    robots: { index: true, follow: true },
  };
}

export function jsonLd(data: Record<string, unknown>) {
  return { __html: JSON.stringify({ "@context": "https://schema.org", ...data }) };
}

export const orgJsonLd = {
  "@type": "Organization",
  name: SITE.name,
  url: SITE.url,
  email: SITE.email,
  telephone: SITE.phone,
  address: { "@type": "PostalAddress", addressLocality: "Catania", addressCountry: "IT" },
  sameAs: [],
};

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE.url}${it.path}`,
    })),
  };
}
