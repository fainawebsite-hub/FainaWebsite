import Link from "next/link";
import Image from "next/image";
import { images } from "@/content/images";
export default function NotFound() {
  return <main className="faina-not-found section-shell">
    <Image src={images.logo} alt="Faina Restaurante" width={108} height={108} />
    <p className="eyebrow">404 · Faina Restaurante</p><h1>Página não encontrada</h1>
    <p>O endereço pode ter mudado ou já não estar disponível. Continue a descobrir a Faina na Praia da Vagueira.</p>
    <div className="faina-not-found__links"><Link className="button button--ink" href="/pt">Voltar ao início</Link><Link className="button button--outline" href="/pt/ementa">Ver ementa</Link><Link className="text-link" href="/pt/contactos">Contactos</Link></div>
    <p lang="en" style={{marginTop:32}}>Page not found. <Link href="/en">English homepage</Link> · <Link href="/en/menu">Menu</Link></p>
  </main>;
}
