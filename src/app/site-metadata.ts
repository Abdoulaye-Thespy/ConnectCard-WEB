import type { Metadata } from "next";
import { fr } from "./connectcard-content";

// URL publique du site : à définir via NEXT_PUBLIC_SITE_URL en production
// (sur Vercel, l’URL de production est utilisée automatiquement).
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

// Image de partage générée par app/opengraph-image.tsx et app/twitter-image.tsx.
const shareImage = { width: 1200, height: 630, alt: fr.meta.ogImageAlt };

// Les champs openGraph / twitter d’une page remplacent ceux du layout (images comprises) :
// chaque page passe donc par ce helper pour garder un jeu complet.
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: fr.meta.locale,
      siteName: fr.nav.brand,
      url: path,
      title,
      description,
      images: [{ url: "/opengraph-image", type: "image/png", ...shareImage }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: "/twitter-image", ...shareImage }],
    },
  };
}
