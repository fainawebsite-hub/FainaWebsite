// Generated WebP variants retain the original assets for CMS and existing URLs.
const optimizedPhoto = (src: string) => src.replace("/images/pages/", "/images/optimized/").replace(/\.(png|jpe?g)$/i, ".webp");
// Every page owns a clearly named set of assets under public/images/pages.
export const images = {
  brand: {
    logo: "/images/brand/logo/faina-logo.png",
    tileRail: "/images/brand/patterns/faina-azulejo-strip.png",
    separator: "/images/brand/patterns/separador140.png",
  },
  home: {
    hero: { large: "/images/pages/home/hero/hero-large.png", smallOne: "/images/pages/home/hero/hero-small-01.png", smallTwo: "/images/pages/home/hero/hero-small-02.png" },
    heroBackground: optimizedPhoto("/images/pages/home/hero/Mediterranean Seafood Feast at Faina.png"),
    categories: { fish: "/images/pages/home/categories/fresh-fish.jpg", seafood: "/images/pages/home/categories/shellfish.jpg", rice: optimizedPhoto("/images/pages/home/categories/rice-and-stews.png"), specials: "/images/pages/home/categories/house-specialities.jpeg" },
    christmas: "/images/pages/home/christmas/christmas-dining.jpg",
    experience: optimizedPhoto("/images/pages/home/experience/restaurant-moments.jpg"),
    gallery: [optimizedPhoto("/images/pages/home/gallery/gallery-01.png"), optimizedPhoto("/images/pages/home/gallery/gallery-02.png"), optimizedPhoto("/images/pages/home/gallery/gallery-03.png"), optimizedPhoto("/images/pages/home/gallery/gallery-04.png"), optimizedPhoto("/images/pages/home/gallery/gallery-05.jpg"), optimizedPhoto("/images/pages/home/gallery/gallery-06.jpg"), optimizedPhoto("/images/pages/home/gallery/gallery-07.jpg"), optimizedPhoto("/images/pages/home/gallery/gallery-08.jpeg"), optimizedPhoto("/images/pages/home/gallery/gallery-09.png"), optimizedPhoto("/images/pages/home/gallery/gallery-10.jpg"), optimizedPhoto("/images/pages/home/gallery/gallery-11.jpg"), optimizedPhoto("/images/pages/home/gallery/gallery-12.jpg"), optimizedPhoto("/images/pages/home/gallery/gallery-13.jpeg"), optimizedPhoto("/images/pages/home/gallery/gallery-14.jpg"), optimizedPhoto("/images/pages/home/gallery/gallery-15.jpg"), optimizedPhoto("/images/pages/home/gallery/gallery-16.jpg"), optimizedPhoto("/images/pages/home/gallery/gallery-17.jpg"), optimizedPhoto("/images/pages/home/gallery/gallery-18.png"), optimizedPhoto("/images/pages/home/gallery/gallery-19.jpg"), optimizedPhoto("/images/pages/home/gallery/gallery-20.jpg"), optimizedPhoto("/images/pages/home/gallery/gallery-21.png"), optimizedPhoto("/images/pages/home/gallery/gallery-22.png"), optimizedPhoto("/images/pages/home/gallery/gallery-23.png"), optimizedPhoto("/images/pages/home/gallery/gallery-24.png"), optimizedPhoto("/images/pages/home/gallery/gallery-25.png")],
  },
  aboutPage: {
    hero: optimizedPhoto("/images/pages/about/Faina Space Entrance.png"),
    owners: optimizedPhoto("/images/pages/about/Owners.png"),
    entrance: optimizedPhoto("/images/pages/about/Faina Space Entrance.png"),
  },
  groups: { hero: optimizedPhoto("/images/pages/groups/groups-hero.png") },
  christmasPage: {
    hero: optimizedPhoto("/images/pages/christmas/christmas-hero.jpg"),
    poster: "/images/pages/christmas/Faina Christmas Dinner Poster.png",
    table: "/images/pages/christmas/christmas-table.jpg",
    menus: [
      "/images/pages/christmas/faina-menu-natal-1.jpeg",
      "/images/pages/christmas/faina-menu-natal-2.jpeg",
      "/images/pages/christmas/faina-menu-natal-3.jpeg",
      "/images/pages/christmas/Fina-menu-natal-4.jpeg",
    ],
  },
  // Existing component aliases, all resolved to the organised page folders above.
  logo: "/images/brand/logo/faina-logo.png",
  tileRail: "/images/brand/patterns/faina-azulejo-strip.png",
  separator: "/images/brand/patterns/separador140.png",
  hero: optimizedPhoto("/images/pages/home/hero/Mediterranean Seafood Feast at Faina.png"),
  heroSmallOne: "/images/pages/home/hero/hero-small-01.png",
  heroSmallTwo: "/images/pages/home/hero/hero-small-02.png",
  about: optimizedPhoto("/images/pages/about/Owners.png"),
  categories: { fish: "/images/pages/home/categories/fresh-fish.jpg", seafood: "/images/pages/home/categories/shellfish.jpg", rice: optimizedPhoto("/images/pages/home/categories/rice-and-stews.png"), specials: "/images/pages/home/categories/house-specialities.jpeg" },
  moments: optimizedPhoto("/images/pages/home/experience/restaurant-moments.jpg"),
  christmas: optimizedPhoto("/images/pages/christmas/christmas-hero.jpg"),
  gallery: [optimizedPhoto("/images/pages/home/gallery/gallery-01.png"), optimizedPhoto("/images/pages/home/gallery/gallery-02.png"), optimizedPhoto("/images/pages/home/gallery/gallery-03.png"), optimizedPhoto("/images/pages/home/gallery/gallery-04.png"), optimizedPhoto("/images/pages/home/gallery/gallery-05.jpg"), optimizedPhoto("/images/pages/home/gallery/gallery-06.jpg"), optimizedPhoto("/images/pages/home/gallery/gallery-07.jpg"), optimizedPhoto("/images/pages/home/gallery/gallery-08.jpeg"), optimizedPhoto("/images/pages/home/gallery/gallery-09.png"), optimizedPhoto("/images/pages/home/gallery/gallery-10.jpg"), optimizedPhoto("/images/pages/home/gallery/gallery-11.jpg"), optimizedPhoto("/images/pages/home/gallery/gallery-12.jpg"), optimizedPhoto("/images/pages/home/gallery/gallery-13.jpeg"), optimizedPhoto("/images/pages/home/gallery/gallery-14.jpg"), optimizedPhoto("/images/pages/home/gallery/gallery-15.jpg"), optimizedPhoto("/images/pages/home/gallery/gallery-16.jpg"), optimizedPhoto("/images/pages/home/gallery/gallery-17.jpg"), optimizedPhoto("/images/pages/home/gallery/gallery-18.png"), optimizedPhoto("/images/pages/home/gallery/gallery-19.jpg"), optimizedPhoto("/images/pages/home/gallery/gallery-20.jpg"), optimizedPhoto("/images/pages/home/gallery/gallery-21.png"), optimizedPhoto("/images/pages/home/gallery/gallery-22.png"), optimizedPhoto("/images/pages/home/gallery/gallery-23.png"), optimizedPhoto("/images/pages/home/gallery/gallery-24.png"), optimizedPhoto("/images/pages/home/gallery/gallery-25.png")],
  location: optimizedPhoto("/images/pages/home/gallery/gallery-06.jpg"),
} as const;
