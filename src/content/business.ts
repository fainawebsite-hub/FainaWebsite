import { siteUrl } from "@/content/metadata";

// Confirmar horário final com Sónia antes do lançamento
export const business = {
  name: "Faina Restaurante",
  url: siteUrl,
  phone: "+351234794060",
  displayPhone: "234 794 060",
  email: "restaurantefaina@gmail.com",
  country: "Portugal",
  address: {
    streetAddress: "Largo Parracho Branco",
    addressLocality: "Praia da Vagueira",
    addressRegion: "Vagos, Aveiro",
    postalCode: "3840-272",
    addressCountry: "PT",
  },
  reservationUrl: "https://www.vagueirabairrodigital.pt/pt/loja/88526/restaurante-faina",
  instagram: "https://www.instagram.com/faina.restaurante/",
  facebook: "https://www.facebook.com/p/Faina-Restaurante-61573816637674/",
  tiktok: "https://www.tiktok.com/@fainarestaurante",
  languages: ["pt-PT", "en-GB"],
  hours: [
    { day: { pt: "Segunda-feira", en: "Monday" }, hours: { pt: "Encerrado", en: "Closed" } },
    { day: { pt: "Terça-feira", en: "Tuesday" }, hours: { pt: "11h30–15h, 19h–22h", en: "11h30–15h, 19h–22h" } },
    { day: { pt: "Quarta-feira", en: "Wednesday" }, hours: { pt: "11h30–15h, 19h–22h", en: "11h30–15h, 19h–22h" } },
    { day: { pt: "Quinta-feira", en: "Thursday" }, hours: { pt: "11h30–15h, 19h–22h", en: "11h30–15h, 19h–22h" } },
    { day: { pt: "Sexta-feira", en: "Friday" }, hours: { pt: "11h30–15h, 19h–22h", en: "11h30–15h, 19h–22h" } },
    { day: { pt: "Sábado", en: "Saturday" }, hours: { pt: "11h30–15h, 19h–22h", en: "11h30–15h, 19h–22h" } },
    { day: { pt: "Domingo", en: "Sunday" }, hours: { pt: "11h30–15h", en: "11h30–15h" } },
  ],
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Tuesday", opens: "11:30", closes: "15:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Tuesday", opens: "19:00", closes: "22:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Wednesday", "Thursday", "Friday", "Saturday"], opens: "11:30", closes: "15:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Wednesday", "Thursday", "Friday", "Saturday"], opens: "19:00", closes: "22:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Sunday", opens: "11:30", closes: "15:00" },
  ],
} as const;
