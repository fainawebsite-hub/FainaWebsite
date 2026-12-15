import type { MetadataRoute } from "next";
import { metadataUrl } from "@/content/metadata";

export const dynamic = "force-static";

const localizedRoutes = [
  { portuguese: "/pt", english: "/en", priority: 1 },
  { portuguese: "/pt/ementa", english: "/en/menu", priority: 0.8 },
  { portuguese: "/pt/sobre", english: "/en/about", priority: 0.8 },
  { portuguese: "/pt/grupos-eventos", english: "/en/groups-events", priority: 0.8 },
  { portuguese: "/pt/jantares-de-natal", english: "/en/christmas-dinners", priority: 0.8 },
  { portuguese: "/pt/contactos", english: "/en/contact", priority: 0.8 },
  { portuguese: "/pt/vagueira-a-mesa", english: "/en/dining-in-vagueira", priority: 0.7 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return localizedRoutes.flatMap(({ portuguese, english, priority }) => {
    const alternates = {
      languages: {
        "pt-PT": metadataUrl(portuguese),
        en: metadataUrl(english),
        "x-default": metadataUrl(portuguese),
      },
    };

    return [
      { url: metadataUrl(portuguese), alternates, changeFrequency: "weekly", priority },
      { url: metadataUrl(english), alternates, changeFrequency: "weekly", priority },
    ];
  });
}
