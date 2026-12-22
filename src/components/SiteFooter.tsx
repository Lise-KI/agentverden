import Link from "next/link";
import Logo from "@/components/Logo";
import { categories } from "@/data/categories";
import { agents } from "@/data/agents";
import { agentName, categoryName } from "@/i18n/content";
import { localePath, type Lang } from "@/i18n/lang";
import { UI } from "@/i18n/ui";

export default function SiteFooter({ lang }: { lang: Lang }) {
  const t = UI[lang];
  const href = (p: string) => localePath(lang, p);
  // Sider som bare finnes på norsk, lenker alltid til den norske versjonen.
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__about">
          <Link href={href("/")} className="wordmark">
            <Logo size={28} />
            Agentverden
          </Link>
          <p>{t.tagline}</p>
        </div>
        <nav aria-label={t.topics}>
          <h2>{t.topics}</h2>
          <ul>
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={href(`/emner/${c.slug}`)}>{categoryName(c.slug, lang)}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label={t.agents}>
          <h2>{t.agents}</h2>
          <ul>
            {agents.map((a) => (
              <li key={a.slug}>
                <Link href={href(`/agenter/${a.slug}`)}>{agentName(a.slug, lang)}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label={t.footerAbout}>
          <h2>Agentverden</h2>
          <ul>
            <li><Link href={href("/om")}>{t.footer.about}</Link></li>
            <li><Link href={href("/guider")}>{t.footer.guides}</Link></li>
            <li><Link href={href("/nytt")}>{t.footer.news}</Link></li>
            <li><Link href={href("/ebok")}>{t.footer.ebook}</Link></li>
            <li><Link href="/send-inn">{t.footer.submit}</Link></li>
            <li><Link href={href("/verktoy")}>{t.footer.tools}</Link></li>
            <li><Link href="/sponsor">{t.footer.sponsor}</Link></li>
            <li><Link href={href("/rss.xml")}>RSS</Link></li>
            <li><Link href="/personvern">{t.footer.privacy}</Link></li>
            <li><Link href="/ansvarsfraskrivelse">{t.footer.disclaimer}</Link></li>
          </ul>
        </nav>
        <p className="site-footer__legal">{t.footer.legal}</p>
      </div>
    </footer>
  );
}
