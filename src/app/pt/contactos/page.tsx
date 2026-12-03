import { ContactPage } from "@/components/ContactPage";
import { pageMetadata } from "@/content/metadata";
export const metadata = pageMetadata({ title: "Contactos | Restaurante Faina, Praia da Vagueira", description: "Contactos, localização e horários do Restaurante Faina na Praia da Vagueira, Vagos, Aveiro.", canonical: "/pt/contactos", portuguesePath: "/pt/contactos", englishPath: "/en/contact", locale: "pt" });
export default function Contactos() { return <ContactPage locale="pt" />; }
