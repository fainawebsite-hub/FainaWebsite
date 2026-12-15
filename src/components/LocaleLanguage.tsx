"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
export function LocaleLanguage() {
  const pathname = usePathname();
  useEffect(() => { document.documentElement.lang = /^\/en(?:\/|$)/.test(pathname) ? "en-GB" : "pt-PT"; }, [pathname]);
  return null;
}
