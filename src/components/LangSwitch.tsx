"use client";

import { usePathname } from "next/navigation";
import { basePath, hasEnglish, localePath, type Lang } from "@/i18n/lang";
import { UI } from "@/i18n/ui";

// Bytter til samme side på det andre språket. Finnes ikke siden på engelsk
// (e-bok, juridiske sider), går knappen til den engelske forsiden.
// Vanlig <a>, ikke <Link>: språkene har hver sin rot-layout, så byttet er
// uansett en full sidelasting.
export default function LangSwitch({ lang }: { lang: Lang }) {
  const pathname = usePathname() || "/";
  const path = basePath(pathname);
  const other: Lang = lang === "no" ? "en" : "no";
  const target = other === "en" ? (hasEnglish(path) ? localePath("en", path) : "/en/") : path;
  const t = UI[lang].langSwitch;

  return (
    <a
      href={target}
      className="lang-switch"
      hrefLang={other === "en" ? "en" : "nb"}
      lang={other === "en" ? "en" : "no"}
      aria-label={t.aria}
    >
      <span aria-hidden="true">{t.short}</span>
      <span className="lang-switch__label">{t.label}</span>
    </a>
  );
}
