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
  title: "Faina Restaurante | Peixe Fresco e Marisco na Praia da Vagueira",
  description: "Restaurante Faina na Praia da Vagueira, Vagos. Cozinha portuguesa, peixe fresco do mercado, marisco, caldeiradas e reservas online.",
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

export function pageMetadata({ title, description, canonical, portuguesePath, englishPath, locale }: PageMetadataInput): Metadata {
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
