"use client";

import Image from "next/image";
import { X } from "lucide-react";
import { useEffect, useState } from "react";
import type { Locale } from "@/content/site";

type ChristmasMenusProps = {
  locale: Locale;
  menus: readonly string[];
};

export function ChristmasMenus({ locale, menus }: ChristmasMenusProps) {
  const [openMenu, setOpenMenu] = useState<number | null>(null);
  const isPortuguese = locale === "pt";
  const activeMenu = openMenu === null ? null : menus[openMenu];

  useEffect(() => {
    if (openMenu === null) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenMenu(null);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [openMenu]);

  return (
    <section className="christmas-menus" aria-labelledby="christmas-menus-title">
      <div className="section-shell">
        <div className="christmas-menus__intro">
          <h2 id="christmas-menus-title">{isPortuguese ? "4 menus para celebrar" : "4 menus to celebrate"}</h2>
          <p>{isPortuguese ? "Escolha o menu que melhor combina com o seu jantar de Natal na Faina." : "Choose the menu that best suits your Christmas gathering at Faina."}</p>
        </div>
        <div className="christmas-menus__grid">
          {menus.map((menu, index) => {
            const alt = isPortuguese ? `Menu de Natal Faina ${index + 1}` : `Faina Christmas menu ${index + 1}`;
            return (
              <button className="christmas-menu-card" type="button" key={menu} onClick={() => setOpenMenu(index)} aria-label={isPortuguese ? `Abrir ${alt}` : `Open ${alt}`}>
                <Image src={menu} alt={alt} width={1080} height={1440} sizes="(max-width: 720px) calc(100vw - 40px), (max-width: 1240px) calc((100vw - 88px) / 2), 576px" />
              </button>
            );
          })}
        </div>
      </div>

      {activeMenu && (
        <div className="christmas-menu-dialog" role="dialog" aria-modal="true" aria-label={isPortuguese ? "Visualização ampliada do menu de Natal" : "Enlarged Christmas menu"} onClick={() => setOpenMenu(null)}>
          <div className="christmas-menu-dialog__content" onClick={(event) => event.stopPropagation()}>
            <button className="christmas-menu-dialog__close" type="button" onClick={() => setOpenMenu(null)} aria-label={isPortuguese ? "Fechar menu" : "Close menu"}>
              <X aria-hidden="true" />
            </button>
            <Image src={activeMenu} alt={isPortuguese ? `Menu de Natal Faina ${(openMenu ?? 0) + 1}` : `Faina Christmas menu ${(openMenu ?? 0) + 1}`} width={1080} height={1440} sizes="90vw" />
          </div>
        </div>
      )}
    </section>
  );
}
