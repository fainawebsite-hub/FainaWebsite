"use client";

import { useEffect, useMemo, useState } from "react";
import type { MenuCategory, MenuLocale } from "@/content/menu";
import { getPublicMenu } from "@/lib/supabase-api";

export function MenuLive({ locale, fallback }: { locale: MenuLocale; fallback: MenuCategory[] }) {
  const [categories, setCategories] = useState<MenuCategory[]>(fallback);

  useEffect(() => {
    let cancelled = false;
    getPublicMenu()
      .then(({ categories: dbCategories, items }) => {
        if (cancelled || dbCategories.length === 0) return;
        const mapped: MenuCategory[] = dbCategories.map((category) => ({
          id: category.slug,
          title: { pt: category.name_pt, en: category.name_en },
          intro: { pt: category.intro_pt, en: category.intro_en },
          availability: category.availability_pt || category.availability_en
            ? { pt: category.availability_pt ?? "", en: category.availability_en ?? "" }
            : undefined,
          items: items
            .filter((item) => item.category_id === category.id)
            .sort((a, b) => a.sort_order - b.sort_order)
            .map((item) => ({
              name: { pt: item.name_pt, en: item.name_en || item.name_pt },
              description: { pt: item.description_pt ?? "", en: item.description_en ?? "" },
              price: item.price,
              featured: item.is_featured,
              available: item.is_active,
            })),
        }));
        setCategories(mapped);
      })
      .catch(() => undefined);
    return () => { cancelled = true; };
  }, []);

  const active = useMemo(
    () => categories.filter((category) => category.items.some((item) => item.available)),
    [categories],
  );

  return <>
    <nav className="menu-nav" aria-label={locale === "pt" ? "Categorias da ementa" : "Menu categories"}>
      <div className="section-shell">{active.map((category) => <a key={category.id} href={`#${category.id}`}>{category.title[locale]}</a>)}</div>
    </nav>
    <section className="menu-categories">
      {active.map((category) => <section id={category.id} className="menu-category" key={category.id}>
        <div className="section-shell menu-category__inner">
          <header><div>
            <p className="eyebrow">{locale === "pt" ? "Faina à mesa" : "Faina at the table"}</p>
            <h2>{category.title[locale]}</h2>
            <p>{category.intro[locale]}</p>
            {category.availability && <small>{category.availability[locale]}</small>}
          </div></header>
          <ul>
            {category.items.filter((item) => item.available).map((item) => <li key={item.name.pt}>
              <span>
                {item.name[locale]}
                {item.description?.[locale] ? <small className="menu-item-description">{item.description[locale]}</small> : null}
              </span>
              <strong>{item.price}</strong>
            </li>)}
          </ul>
        </div>
      </section>)}
    </section>
  </>;
}
