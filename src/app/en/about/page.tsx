import { AboutPage } from "@/components/AboutPage";
import { pageMetadata } from "@/content/metadata";
export const metadata = pageMetadata({ title: "About Faina | Faina Restaurant, Praia da Vagueira", description: "Discover Faina Restaurant, Portuguese cooking and its connection to Praia da Vagueira, Vagos.", canonical: "/en/about", portuguesePath: "/pt/sobre", englishPath: "/en/about", locale: "en" });
export default function About() { return <AboutPage locale="en" />; }
