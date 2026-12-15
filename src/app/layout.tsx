import type { Metadata } from "next";
import { Caveat, DM_Sans, Oswald } from "next/font/google";
import { HomeScrollReset } from "@/components/HomeScrollReset";
import { business } from "@/content/business";
import { metadataBase, metadataUrl, socialMetadata, socialPreview } from "@/content/metadata";
import "./globals.css";

const body = DM_Sans({ variable: "--font-body", subsets: ["latin"], display: "swap" });
const display = Oswald({ variable: "--font-display", subsets: ["latin"], display: "swap" });
const script = Caveat({ variable: "--font-script", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase,
  title: socialMetadata.title,
  description: socialMetadata.description,
  applicationName: socialMetadata.siteName,
  robots: { index: true, follow: true },
  openGraph: {
    title: socialMetadata.title,
    description: socialMetadata.description,
    type: "website",
    url: "/",
    siteName: socialMetadata.siteName,
    locale: "pt_PT",
    images: [socialPreview],
  },
  twitter: {
    card: "summary_large_image",
    title: socialMetadata.title,
    description: socialMetadata.description,
    images: [socialPreview],
  },
  icons: {
    icon: "/images/brand/logo/faina-logo.png",
    apple: "/images/brand/logo/faina-logo.png",
  },
};

const menuUrl = metadataUrl("/pt/ementa");

const restaurantStructuredData = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  "@id": metadataUrl("/#restaurant"),
  name: business.name,
  alternateName: "Restaurante Faina",
  url: business.url,
  description: socialMetadata.description,
  image: socialPreview.url,
  logo: metadataUrl("/images/brand/logo/faina-logo.png"),
  telephone: business.phone,
  email: business.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: business.address.streetAddress,
    addressLocality: business.address.addressLocality,
    addressRegion: "Aveiro",
    postalCode: business.address.postalCode,
    addressCountry: business.address.addressCountry,
  },
  servesCuisine: ["Portuguese", "Seafood"],
  menu: menuUrl,
  hasMenu: menuUrl,
  acceptsReservations: business.reservationUrl,
  sameAs: [business.instagram, business.facebook, business.tiktok],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-PT">
      <body className={`${body.variable} ${display.variable} ${script.variable}`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(restaurantStructuredData).replace(/</g, "\\u003c"),
          }}
        />
        <HomeScrollReset />
        {children}
      </body>
    </html>
  );
}
