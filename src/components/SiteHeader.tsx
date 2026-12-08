import Link from "next/link";
import Logo from "@/components/Logo";
import SiteSearch from "@/components/SiteSearch";

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container site-header__bar">
        <Link href="/" className="wordmark" aria-label="Agentverden, til forsiden">
          <Logo size={30} />
          Agentverden
        </Link>
        <div className="site-header__search">
          <SiteSearch />
        </div>
        <nav className="site-nav" aria-label="Hovedmeny">
          <Link href="/emner">Emner</Link>
          <Link href="/agenter">Agenter</Link>
          <Link href="/nytt">Nytt</Link>
          <Link href="/verktoy">Verktøy</Link>
        </nav>
        <Link href="/ebok/#nyhetsbrev" className="btn btn--primary btn--small">
          Gratis e-bok
        </Link>
      </div>
    </header>
  );
}
