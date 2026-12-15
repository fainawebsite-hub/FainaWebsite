import { business } from "@/content/business";
import { images } from "@/content/images";
import { metadataUrl, socialMetadata } from "@/content/metadata";
const restaurantId = metadataUrl("/#restaurant");
export const restaurantGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Restaurant", "@id": restaurantId, name: business.name,
      alternateName: "Restaurante Faina", url: metadataUrl("/pt"),
      description: socialMetadata.description,
      image: [metadataUrl(images.hero), metadataUrl(images.aboutPage.entrance), metadataUrl(images.home.categories.fish)],
      logo: metadataUrl(images.logo), telephone: business.phone, email: business.email,
      address: { "@type": "PostalAddress", ...business.address, addressRegion: "Aveiro" },
      servesCuisine: ["Portuguese", "Seafood"],
      hasMenu: metadataUrl("/pt/ementa"), menu: metadataUrl("/pt/ementa"),
      acceptsReservations: business.reservationUrl,
      sameAs: [business.instagram, business.facebook, business.tiktok],
      openingHoursSpecification: business.openingHoursSpecification,
    },
    { "@type": "WebSite", "@id": metadataUrl("/#website"), url: metadataUrl("/"), name: business.name, alternateName: "Restaurante Faina", inLanguage: ["pt-PT", "en"], publisher: { "@id": restaurantId } },
  ],
};
