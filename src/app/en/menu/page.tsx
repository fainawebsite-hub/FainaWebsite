import { MenuPage } from "@/components/MenuPage";
import { pageMetadata } from "@/content/metadata";
export const metadata = pageMetadata({ title: "Menu | Faina Restaurant, Praia da Vagueira", description: "Explore Faina Restaurant's menu in Praia da Vagueira: fresh fish, shellfish, seafood rice, stews, salt cod, meat, vegetarian options and desserts.", canonical: "/en/menu", portuguesePath: "/pt/ementa", englishPath: "/en/menu", locale: "en" });
export default function Menu() { return <MenuPage locale="en" />; }
