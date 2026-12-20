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
      {other === "en" ? <FlagUK /> : <FlagNO />}
      <span aria-hidden="true">{t.short}</span>
      <span className="lang-switch__label">{t.label}</span>
    </a>
  );
}

// Flaggene er tegnet som SVG (emoji-flagg vises ikke på Windows).
// Knappen viser flagget til språket den bytter til.
function FlagNO() {
  return (
    <svg className="lang-switch__flag" viewBox="0 0 22 16" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <rect width="22" height="16" fill="#BA0C2F" />
      <path d="M0 8h22M8 0v16" stroke="#fff" strokeWidth="4" />
      <path d="M0 8h22M8 0v16" stroke="#00205B" strokeWidth="2" />
    </svg>
  );
}

function FlagUK() {
  return (
    <svg className="lang-switch__flag" viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <clipPath id="flag-uk-t">
        <path d="M30 15h30v15zv15H0zH0V0zV0h30z" />
      </clipPath>
      <rect width="60" height="30" fill="#012169" />
      <path d="M0 0l60 30M60 0L0 30" stroke="#fff" strokeWidth="6" />
      <path d="M0 0l60 30M60 0L0 30" clipPath="url(#flag-uk-t)" stroke="#C8102E" strokeWidth="4" />
      <path d="M30 0v30M0 15h60" stroke="#fff" strokeWidth="10" />
      <path d="M30 0v30M0 15h60" stroke="#C8102E" strokeWidth="6" />
    </svg>
  );
}
