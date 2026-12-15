import { VagueiraGuide } from "@/components/VagueiraGuide";
import { pageMetadata } from "@/content/metadata";
export const metadata = pageMetadata({ title: "Onde Comer na Praia da Vagueira | Faina Restaurante", description: "Descubra a cozinha da Faina em Vagos: peixe fresco, arroz de marisco, caldeiradas, polvo e informações para almoçar ou jantar na Praia da Vagueira.", canonical: "/pt/vagueira-a-mesa", portuguesePath: "/pt/vagueira-a-mesa", englishPath: "/en/dining-in-vagueira", locale: "pt" });
export default function Guide() { return <VagueiraGuide locale="pt" />; }
