import type { Metadata } from "next";

const canonicalSiteUrl = "https://www.fainarestaurante.com";
const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "");

// Cloudflare Pages may override this at build time. The production fallback
// prevents local or preview builds from emitting localhost canonicals.
export const siteUrl = configuredSiteUrl || canonicalSiteUrl;

export const metadataBase = new URL(siteUrl);

export const socialPreview = {
  url: new URL("/images/Faina%20Link%20Preview.png", metadataBase).toString(),
  width: 1200,
  height: 630,
  alt: "Faina Restaurante na Praia da Vagueira",
};

export const socialMetadata = {
  siteName: "Faina Restaurante",
  title: "Restaurante Faina | Peixe Fresco e Marisco na Vagueira",
  description: "Na Praia da Vagueira, Vagos, o Restaurante Faina serve peixe fresco, arroz de marisco, polvo e cozinha portuguesa. Consulte a ementa e reserve a sua mesa.",
};

export function metadataUrl(pathname: string) {
  return new URL(pathname, metadataBase).toString();
}

type PageMetadataInput = {
  title: string;
  description: string;
  canonical: string;
  portuguesePath: string;
  englishPath: string;
  locale: "pt" | "en";
};

const localTitles: Record<string, string> = {
  "/pt/ementa": "Ementa Faina | Peixe e Marisco na Praia da Vagueira",
  "/pt/sobre": "O Restaurante Faina | Cozinha Portuguesa na Vagueira",
  "/pt/grupos-eventos": "Restaurante para Grupos em Vagos | Faina, Vagueira",
  "/pt/jantares-de-natal": "Jantares de Natal em Vagos | Faina Restaurante",
  "/pt/contactos": "Contactos, Horários e Reservas | Faina Vagueira",
  "/en/menu": "Faina Menu | Fresh Fish and Seafood in Vagueira",
  "/en/about": "About Faina | Portuguese Restaurant in Vagueira",
  "/en/groups-events": "Group Dining in Vagos | Faina Restaurant",
  "/en/christmas-dinners": "Christmas Dinners in Vagos | Faina Restaurant",
  "/en/contact": "Contact, Opening Hours & Booking | Faina Vagueira",
};
export function pageMetadata({ title, description, canonical, portuguesePath, englishPath, locale }: PageMetadataInput): Metadata {
  title = localTitles[canonical] ?? title;
  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        "pt-PT": portuguesePath,
        en: englishPath,
        "x-default": portuguesePath,
      },
    },
    openGraph: {
      title,
      description,
      type: "website",
      url: metadataUrl(canonical),
      siteName: socialMetadata.siteName,
      locale: locale === "pt" ? "pt_PT" : "en_GB",
      images: [socialPreview],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [socialPreview],
    },
  };
}
