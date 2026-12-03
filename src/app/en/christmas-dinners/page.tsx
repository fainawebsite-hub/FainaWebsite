import { ChristmasPage } from "@/components/ChristmasPage";
import { pageMetadata } from "@/content/metadata";
export const metadata = pageMetadata({ title: "Christmas Dinners in Praia da Vagueira | Faina Restaurant", description: "Christmas dinners at Faina in Praia da Vagueira. Bring family, friends or colleagues together and speak with us about groups and availability.", canonical: "/en/christmas-dinners", portuguesePath: "/pt/jantares-de-natal", englishPath: "/en/christmas-dinners", locale: "en" });
export default function ChristmasDinners() { return <ChristmasPage locale="en" />; }
