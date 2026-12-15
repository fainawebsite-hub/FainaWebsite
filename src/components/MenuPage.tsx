import Link from "next/link";
import Image from "next/image";
import { HomeLink } from "@/components/HomeLink";
import { ArrowDownRight } from "lucide-react";
import { Footer } from "@/components/Footer";
import { MenuLive } from "@/components/MenuLive";
import { SpecialMenusLive } from "@/components/SpecialMenusLive";
import { SiteHeader } from "@/components/SiteHeader";
import { business } from "@/content/business";
import { images } from "@/content/images";
import { menuCategories } from "@/content/menu";
import { copy, type Locale } from "@/content/site";

export function MenuPage({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const isPt = locale === "pt";
  const title = isPt ? "A nossa ementa" : "Our menu";
  const subtitle = isPt ? "Peixe fresco, marisco e especialidades da cozinha portuguesa na Praia da Vagueira, em Vagos." : "Fresh fish, seafood and Portuguese specialities in Praia da Vagueira, Vagos.";
  return (
    <main className="menu-page">
      <SiteHeader locale={locale} nav={t.nav} reserve={t.reserve} />
      <section className="menu-hero section-shell"><p className="eyebrow">Faina Restaurante</p><h1>{title}</h1><p className="lead">{subtitle}</p><p className="menu-service">{isPt ? "Almoços · Jantares · Grupos" : "Lunch · Dinner · Groups"}</p></section>
      <aside className="menu-availability section-shell" aria-label={isPt ? "Disponibilidade" : "Availability"}><p>{isPt ? <>Peixe e marisco variam com a lota e a disponibilidade do dia.<br />Confirme connosco as sugestões e os respetivos preços.</> : <>Fish and seafood vary with the daily catch and availability.<br />Please ask us about the day&apos;s suggestions and prices.</>}</p><a className="button button--ink" href={business.reservationUrl} target="_blank" rel="noreferrer">{t.reserve}</a></aside>
      <MenuLive locale={locale} fallback={menuCategories} />
      <SpecialMenusLive locale={locale} />
      <section className="faina-practical section-shell" aria-labelledby="menu-practical-title">
        <p className="eyebrow">{isPt ? "À mesa na Vagueira" : "Dining in Vagueira"}</p>
        <h2 id="menu-practical-title">{isPt ? "Antes de escolher a sua mesa" : "Before booking your table"}</h2>
        <div className="faina-practical__grid">
          <article><h3>{isPt ? "Que especialidades posso encontrar?" : "What are the specialities?"}</h3><p>{isPt ? "A ementa inclui peixe fresco do mercado, arroz de marisco, caldeiradas, polvo e outras receitas portuguesas. A seleção de peixe e marisco depende da disponibilidade diária." : "The menu includes fresh market fish, seafood rice, stews, octopus and other Portuguese dishes. Fish and seafood are subject to daily availability."}</p></article>
          <article><h3>{isPt ? "Há opções além de peixe e marisco?" : "Are there alternatives to seafood?"}</h3><p>{isPt ? "Sim. Consulte também as sugestões de carne, opções vegan e propostas para crianças na ementa." : "Yes. See the meat dishes, vegan options and children's dishes on the menu."}</p></article>
          <article><h3>{isPt ? "Posso reservar para um grupo?" : "Can I book for a group?"}</h3><p>{isPt ? "A Faina recebe grupos para almoços, jantares e celebrações. " : "Faina welcomes groups for lunch, dinner and celebrations. "}<Link href={isPt ? "/pt/grupos-eventos" : "/en/groups-events"}>{isPt ? "Informações e menus de grupo" : "Group dining information"}</Link>.</p></article>
        </div>
      </section>
      <div className="faina-separator faina-separator--blue menu-desserts-separator" aria-hidden="true"><Image src={images.separator} alt="" width={1920} height={140} sizes="100vw" /></div>
      <section className="menu-cta"><div className="section-shell"><p className="eyebrow eyebrow--gold">Faina à mesa</p><h2>{isPt ? "Reserve o seu lugar" : "Reserve your table"}</h2><p>{isPt ? "Para almoços, jantares e grupos, fale connosco." : "For lunch, dinner and groups, get in touch."}</p><a className="button button--gold" href={business.reservationUrl} target="_blank" rel="noreferrer">{t.reserve}<ArrowDownRight /></a><HomeLink className="text-link text-link--light" href={`/${locale}`}>{isPt ? "Voltar ao início" : "Back home"}</HomeLink></div></section>
      <Footer locale={locale} text={t.footer} />
    </main>
  );
}
