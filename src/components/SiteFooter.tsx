import Link from "next/link";
import Logo from "@/components/Logo";
import { categories } from "@/data/categories";
import { agents } from "@/data/agents";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__about">
          <Link href="/" className="wordmark">
            <Logo size={28} />
            Agentverden
          </Link>
          <p>Lær å bruke AI-agenter i hverdagen, med konkrete eksempler forklart på norsk.</p>
        </div>
        <nav aria-label="Emner">
          <h2>Emner</h2>
          <ul>
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/emner/${c.slug}`}>{c.name}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Agenter">
          <h2>Agenter</h2>
          <ul>
            {agents.map((a) => (
              <li key={a.slug}>
                <Link href={`/agenter/${a.slug}`}>{a.name}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Om Agentverden">
          <h2>Agentverden</h2>
          <ul>
            <li><Link href="/om">Om</Link></li>
            <li><Link href="/nytt">Nytt</Link></li>
            <li><Link href="/ebok">Gratis e-bok</Link></li>
            <li><Link href="/send-inn">Send inn en erfaring</Link></li>
            <li><Link href="/verktoy">Verktøy vi anbefaler</Link></li>
            <li><Link href="/sponsor">Annonser hos oss</Link></li>
            <li><Link href="/rss.xml">RSS</Link></li>
            <li><Link href="/personvern">Personvern</Link></li>
            <li><Link href="/ansvarsfraskrivelse">Ansvarsfraskrivelse</Link></li>
          </ul>
        </nav>
        <p className="site-footer__legal">© 2026 Agentverden. Alle artikler er skrevet med egne ord.</p>
      </div>
    </footer>
  );
}
