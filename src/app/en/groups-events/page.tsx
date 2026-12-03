import { GroupsPage } from "@/components/GroupsPage";
import { pageMetadata } from "@/content/metadata";
export const metadata = pageMetadata({ title: "Groups and Events | Faina Restaurant, Vagueira", description: "Group meals, celebrations and company dinners at Faina Restaurant in Praia da Vagueira, Vagos.", canonical: "/en/groups-events", portuguesePath: "/pt/grupos-eventos", englishPath: "/en/groups-events", locale: "en" });
export default function GroupsEvents() { return <GroupsPage locale="en" />; }
