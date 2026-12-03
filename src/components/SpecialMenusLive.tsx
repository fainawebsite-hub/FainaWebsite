"use client";

import { useEffect, useState } from "react";
import { FileText, ExternalLink } from "lucide-react";
import type { Locale } from "@/content/site";
import { getPublicSpecialMenus, type DbSpecialMenu } from "@/lib/supabase-api";

export function SpecialMenusLive({ locale }: { locale: Locale }) {
  const [menus, setMenus] = useState<DbSpecialMenu[]>([]);

  useEffect(() => {
    let cancelled = false;

    getPublicSpecialMenus()
      .then((items) => {
        if (!cancelled) setMenus(items);
      })
      .catch(() => undefined);

    return () => {
      cancelled = true;
    };
  }, []);

  if (menus.length === 0) return null;

  const isPt = locale === "pt";

  return <section className="special-menus-public">
    <div className="section-shell">
      <header className="special-menus-public__header">
        <p className="eyebrow">{isPt ? "Menus especiais" : "Special menus"}</p>
        <h2>{isPt ? "À mesa, por tempo limitado" : "At the table, for a limited time"}</h2>
        <p>{isPt
          ? "Consulte aqui os menus especiais atualmente disponíveis no Faina."
          : "Explore the special menus currently available at Faina."}</p>
      </header>

      <div className="special-menus-public__grid">
        {menus.map((menu) => {
          const title = locale === "pt" ? menu.title_pt : (menu.title_en || menu.title_pt);
          const isPdf = menu.file_type === "application/pdf";

          return <a
            className={`special-menu-public-card ${isPdf ? "special-menu-public-card--pdf" : ""}`}
            href={menu.file_url}
            target="_blank"
            rel="noreferrer"
            key={menu.id}
          >
            <div className="special-menu-public-card__visual">
              {isPdf
                ? <div className="special-menu-public-card__pdf"><FileText aria-hidden="true" /><span>PDF</span></div>
                : <img src={menu.file_url} alt={title} />}
            </div>
            <div className="special-menu-public-card__body">
              <div>
                <span>{isPt ? "Menu especial" : "Special menu"}</span>
                <h3>{title}</h3>
              </div>
              <span className="special-menu-public-card__link">
                {isPt ? "Ver menu" : "View menu"} <ExternalLink aria-hidden="true" />
              </span>
            </div>
          </a>;
        })}
      </div>
    </div>
  </section>;
}
