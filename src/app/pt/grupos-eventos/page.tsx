import { GroupsPage } from "@/components/GroupsPage";
import { pageMetadata } from "@/content/metadata";
export const metadata = pageMetadata({ title: "Grupos e Eventos | Restaurante Faina, Vagueira", description: "Refeições de grupo, celebrações e jantares de empresa no Restaurante Faina, na Praia da Vagueira, Vagos.", canonical: "/pt/grupos-eventos", portuguesePath: "/pt/grupos-eventos", englishPath: "/en/groups-events", locale: "pt" });
export default function GruposEventos() { return <GroupsPage locale="pt" />; }
