import { VagueiraGuide } from "@/components/VagueiraGuide";
import { pageMetadata } from "@/content/metadata";
export const metadata = pageMetadata({ title: "Where to Eat in Praia da Vagueira | Faina Restaurant", description: "Explore Faina's Portuguese cooking in Vagos: fresh fish, seafood rice, fish stews, octopus and practical information for dining by Vagueira Beach.", canonical: "/en/dining-in-vagueira", portuguesePath: "/pt/vagueira-a-mesa", englishPath: "/en/dining-in-vagueira", locale: "en" });
export default function Guide() { return <VagueiraGuide locale="en" />; }
