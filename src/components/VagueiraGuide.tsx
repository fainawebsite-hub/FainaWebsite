import Image from "next/image";
import Link from "next/link";
import { ContentPage } from "@/components/ContentPage";
import { business } from "@/content/business";
import { images } from "@/content/images";
import type { Locale } from "@/content/site";

export function VagueiraGuide({ locale }: { locale: Locale }) {
  const pt = locale === "pt";
  const menu = pt ? "/pt/ementa" : "/en/menu";
  const contact = pt ? "/pt/contactos" : "/en/contact";
  const groups = pt ? "/pt/grupos-eventos" : "/en/groups-events";
  const sections = pt ? [
    { title: "Da praia à mesa", image: images.aboutPage.entrance, alt: "Entrada do Restaurante Faina na Praia da Vagueira", text: "A Praia da Vagueira, no concelho de Vagos, mantém uma ligação à pesca artesanal. Depois de um passeio pelo areal, a poucos metros da praia, a Faina é um ponto de encontro para quem procura cozinha portuguesa, peixe e marisco. O peixe fresco do mercado varia com a disponibilidade do dia; pergunte à equipa pelas sugestões." },
    { title: "Arroz de marisco e pratos para partilhar", image: images.home.categories.rice, alt: "Arroz de marisco na Faina", text: "Na carta da Faina encontra arroz de marisco com lagosta para duas pessoas, arroz de tamboril com gambas e cataplana de marisco. São propostas para pedir ao centro da mesa e partilhar. A seleção de mariscos inclui amêijoas, camarão e sapateira, sujeita à disponibilidade." },
    { title: "Caldeiradas, polvo e sabores portugueses", image: images.gallery[0], alt: "Prato de polvo no Restaurante Faina", text: "Para conhecer outras receitas da nossa cozinha, explore a caldeirada de enguias, a caldeirada mista, o polvo à chef ou o bacalhau à Faina. Há também sugestões de carne, opções vegan e pratos para crianças, úteis quando nem todos à mesa procuram peixe." },
  ] : [
    { title: "From the beach to the table", image: images.aboutPage.entrance, alt: "Entrance to Faina Restaurant in Praia da Vagueira", text: "Praia da Vagueira, in the municipality of Vagos, retains a tradition of artisanal fishing. A few metres from the beach, Faina welcomes guests looking for Portuguese cooking, fish and seafood after a walk along the sand. Fresh market fish varies with availability; ask the team for the day's suggestions." },
    { title: "Seafood rice and dishes to share", image: images.home.categories.rice, alt: "Seafood rice at Faina", text: "Faina's menu includes seafood rice with lobster for two, monkfish and prawn rice, and seafood cataplana. These are dishes to order for the centre of the table and share. Clams, prawns and crab are among the shellfish options, subject to availability." },
    { title: "Fish stews, octopus and Portuguese flavours", image: images.gallery[0], alt: "Octopus dish at Faina Restaurant", text: "To explore other Portuguese recipes, consider eel stew, mixed fish stew, chef's octopus or Faina-style salt cod. Meat dishes, vegan options and children's dishes are also available on the menu, useful when not everyone at the table wants seafood." },
  ];
  return <ContentPage locale={locale} eyebrow={pt ? "Vagueira à mesa" : "Dining in Vagueira"} title={pt ? "Onde comer na Praia da Vagueira" : "Where to eat in Praia da Vagueira"} intro={pt ? "Um guia à cozinha da Faina, para quem visita a costa de Aveiro e procura peixe fresco, marisco e receitas portuguesas em Vagos." : "A guide to Faina's kitchen for visitors exploring the Aveiro coast and looking for fresh fish, seafood and Portuguese cooking in Vagos."} heroImage={{src:images.hero,alt:pt?"Mesa com peixe e marisco na Faina":"Fish and seafood dishes at Faina"}} heroActions={<Link className="button button--ink" href={menu}>{pt?"Consultar ementa":"View menu"}</Link>}>
    <div className="section-shell faina-guide">
      {sections.map(section => <article key={section.title} className="faina-guide__article"><div className="faina-guide__photo"><Image src={section.image} alt={section.alt} fill sizes="(max-width: 760px) 100vw, 45vw" /></div><div><h2>{section.title}</h2><p>{section.text}</p><Link className="text-link" href={menu}>{pt?"Explorar a ementa":"Explore the menu"}</Link></div></article>)}
      <section className="faina-practical" aria-labelledby="guide-plan"><p className="eyebrow">{pt?"Planeie a visita":"Plan your visit"}</p><h2 id="guide-plan">{pt?"Almoço ou jantar na Vagueira":"Lunch or dinner in Vagueira"}</h2><div className="faina-practical__grid">
        <article><h3>{pt?"Localização":"Location"}</h3><p>{pt?"Largo Parracho Branco, Praia da Vagueira, Vagos. Consulte os contactos, o mapa e os horários antes de visitar.":"Largo Parracho Branco, Praia da Vagueira, Vagos. Check directions and opening hours before visiting."}</p><Link href={contact}>{pt?"Contactos e horários":"Contact and opening hours"}</Link></article>
        <article><h3>{pt?"Refeições de grupo":"Group dining"}</h3><p>{pt?"Para aniversários, encontros familiares ou jantares de empresa, fale com a equipa sobre as opções de grupo.":"For birthdays, family gatherings or company dinners, ask the team about group options."}</p><Link href={groups}>{pt?"Grupos e celebrações":"Groups and celebrations"}</Link></article>
        <article><h3>{pt?"Reservas":"Reservations"}</h3><p>{pt?"Reserve online ou contacte-nos para confirmar as sugestões e disponibilidade do dia.":"Book online or contact us to confirm the day's suggestions and availability."}</p><a href={business.reservationUrl} target="_blank" rel="noreferrer">{pt?"Reservar mesa":"Book a table"}</a><p><a href={`tel:${business.phone}`}>{business.displayPhone}</a></p></article>
      </div><p className="faina-guide__source">{pt?"Conheça também a praia e a sua tradição piscatória: ":"Learn more about the beach and its fishing tradition: "}<a href="https://www.visitportugal.com/pt-pt/content/praia-da-vagueira" target="_blank" rel="noreferrer">Visit Portugal</a>.</p></section>
    </div>
  </ContentPage>;
}
