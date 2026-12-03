import { ContactPage } from "@/components/ContactPage";
import { pageMetadata } from "@/content/metadata";
export const metadata = pageMetadata({ title: "Contact | Faina Restaurant, Praia da Vagueira", description: "Contact details, location and opening hours for Faina Restaurant in Praia da Vagueira, Vagos, Aveiro.", canonical: "/en/contact", portuguesePath: "/pt/contactos", englishPath: "/en/contact", locale: "en" });
export default function Contact() { return <ContactPage locale="en" />; }
