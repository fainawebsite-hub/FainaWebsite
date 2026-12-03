import { MenuPage } from "@/components/MenuPage";
import { pageMetadata } from "@/content/metadata";
export const metadata = pageMetadata({ title: "Ementa | Restaurante Faina, Praia da Vagueira", description: "Consulte a ementa do Restaurante Faina na Praia da Vagueira: peixe fresco, marisco, arroz de marisco, caldeiradas, bacalhau, carnes, opções vegetarianas e sobremesas.", canonical: "/pt/ementa", portuguesePath: "/pt/ementa", englishPath: "/en/menu", locale: "pt" });
export default function Ementa() { return <MenuPage locale="pt" />; }
