import { ChristmasPage } from "@/components/ChristmasPage";
import { pageMetadata } from "@/content/metadata";
export const metadata = pageMetadata({ title: "Jantares de Natal na Praia da Vagueira | Faina Restaurante", description: "Jantares de Natal na Faina, na Praia da Vagueira. Reúna família, amigos ou colegas à mesa e fale connosco sobre grupos, menus e disponibilidade.", canonical: "/pt/jantares-de-natal", portuguesePath: "/pt/jantares-de-natal", englishPath: "/en/christmas-dinners", locale: "pt" });
export default function JantaresDeNatal() { return <ChristmasPage locale="pt" />; }
