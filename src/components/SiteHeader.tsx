import Link from "next/link";
import Logo from "@/components/Logo";
import SiteSearch from "@/components/SiteSearch";
import LangSwitch from "@/components/LangSwitch";
import { localePath, type Lang } from "@/i18n/lang";
import { UI } from "@/i18n/ui";

export default function SiteHeader({ lang }: { lang: Lang }) {
  const t = UI[lang];
  const href = (p: string) => localePath(lang, p);
  return (
    <header className="site-header">
      <div className="container site-header__bar">
        <Link href={href("/")} className="wordmark" aria-label={t.toHome}>
          <Logo size={30} />
          Agentverden
        </Link>
        <div className="site-header__search">
          <SiteSearch lang={lang} />
        </div>
        <nav className="site-nav" aria-label={t.mainMenu}>
          <Link href={href("/emner")}>{t.topics}</Link>
          <Link href={href("/agenter")}>{t.agents}</Link>
          <Link href={href("/nytt")}>{t.news}</Link>
          <Link href={href("/verktoy")}>{t.tools}</Link>
        </nav>
        <LangSwitch lang={lang} />
        <Link href={t.headerCta.href} className="btn btn--primary btn--small">
          {t.headerCta.label}
        </Link>
      </div>
    </header>
  );
}
