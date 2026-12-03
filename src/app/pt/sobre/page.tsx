import { AboutPage } from "@/components/AboutPage";
import { pageMetadata } from "@/content/metadata";
export const metadata = pageMetadata({ title: "Sobre a Faina | Restaurante Faina, Praia da Vagueira", description: "Conheça a história do Restaurante Faina, a cozinha portuguesa e a ligação à Praia da Vagueira, Vagos.", canonical: "/pt/sobre", portuguesePath: "/pt/sobre", englishPath: "/en/about", locale: "pt" });
export default function Sobre() { return <AboutPage locale="pt" />; }
