"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, FileText, X } from "lucide-react";
import type { Locale } from "@/content/site";
import {
  getPublicSpecialMenus,
  getPublicSpecialMenuSettings,
  type DbSpecialMenu,
  type DbSpecialMenuSettings,
} from "@/lib/supabase-api";

export function SpecialMenusLive({ locale }: { locale: Locale }) {
  const [menus, setMenus] = useState<DbSpecialMenu[]>([]);
  const [settings, setSettings] = useState<DbSpecialMenuSettings | null>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;

    Promise.all([getPublicSpecialMenus(), getPublicSpecialMenuSettings()])
      .then(([items, sectionSettings]) => {
        if (cancelled) return;
        setMenus(items);
        setSettings(sectionSettings);
      })
      .catch(() => undefined);

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveIndex(null);
      if (event.key === "ArrowLeft") {
        setActiveIndex((current) => current === null ? null : (current - 1 + menus.length) % menus.length);
      }
      if (event.key === "ArrowRight") {
        setActiveIndex((current) => current === null ? null : (current + 1) % menus.length);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, menus.length]);

  if (menus.length === 0) return null;

  const isPt = locale === "pt";
  const subtitle = isPt
    ? settings?.subtitle_pt?.trim()
    : (settings?.subtitle_en?.trim() || settings?.subtitle_pt?.trim());
  const activeMenu = activeIndex === null ? null : menus[activeIndex];

  const goPrevious = () => {
    setActiveIndex((current) => current === null ? null : (current - 1 + menus.length) % menus.length);
  };

  const goNext = () => {
    setActiveIndex((current) => current === null ? null : (current + 1) % menus.length);
  };

  return <section className="special-menus-public">
    <div className="section-shell">
      <header className="special-menus-public__header">
        <p className="eyebrow">Faina Restaurante</p>
        <h2>{isPt ? "Menu especial" : "Special menu"}</h2>
        {subtitle ? <p className="special-menus-public__subtitle">{subtitle}</p> : null}
      </header>

      <div className="special-menus-public__grid">
        {menus.map((menu, index) => {
          const isPdf = menu.file_type === "application/pdf";

          return <button
            className={`special-menu-public-card ${isPdf ? "special-menu-public-card--pdf" : ""}`}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={isPt ? `Abrir menu especial ${index + 1}` : `Open special menu ${index + 1}`}
            key={menu.id}
          >
            {isPdf
              ? <div className="special-menu-public-card__pdf">
                  <FileText aria-hidden="true" />
                  <span>PDF</span>
                </div>
              : <img src={menu.file_url} alt={isPt ? `Menu especial ${index + 1}` : `Special menu ${index + 1}`} />}
          </button>;
        })}
      </div>
    </div>

    {activeMenu ? <div
      className="special-menu-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={isPt ? "Visualização do menu especial" : "Special menu preview"}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) setActiveIndex(null);
      }}
    >
      <div className={`special-menu-lightbox__panel ${activeMenu.file_type === "application/pdf" ? "special-menu-lightbox__panel--pdf" : ""}`}>
        <button
          type="button"
          className="special-menu-lightbox__close"
          onClick={() => setActiveIndex(null)}
          aria-label={isPt ? "Fechar" : "Close"}
        >
          <X aria-hidden="true" />
        </button>

        <div className="special-menu-lightbox__media">
          {activeMenu.file_type === "application/pdf"
            ? <iframe
                src={`${activeMenu.file_url}#view=FitH&toolbar=0&navpanes=0`}
                title={isPt ? "Menu especial em PDF" : "Special menu PDF"}
              />
            : <img
                src={activeMenu.file_url}
                alt={isPt ? `Menu especial ${activeIndex! + 1}` : `Special menu ${activeIndex! + 1}`}
              />}
        </div>

        {activeMenu.file_type === "application/pdf" ? <a
          className="special-menu-lightbox__pdf-link"
          href={activeMenu.file_url}
          target="_blank"
          rel="noreferrer"
        >
          {isPt ? "Abrir PDF" : "Open PDF"} <ExternalLink aria-hidden="true" />
        </a> : null}

        {menus.length > 1 ? <>
          <button
            type="button"
            className="special-menu-lightbox__nav special-menu-lightbox__nav--prev"
            onClick={goPrevious}
            aria-label={isPt ? "Menu anterior" : "Previous menu"}
          >
            <ChevronLeft aria-hidden="true" />
          </button>
          <button
            type="button"
            className="special-menu-lightbox__nav special-menu-lightbox__nav--next"
            onClick={goNext}
            aria-label={isPt ? "Menu seguinte" : "Next menu"}
          >
            <ChevronRight aria-hidden="true" />
          </button>
        </> : null}
      </div>
    </div> : null}
  </section>;
}
