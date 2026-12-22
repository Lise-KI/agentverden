import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import SiteSearch from "@/components/SiteSearch";
import CategoryTiles from "@/components/CategoryTiles";
import EbookPromo from "@/components/EbookPromo";
import { AdBanner, PartnerRow, SponsoredExampleCard } from "@/components/Ads";
import { ads } from "@/data/sponsors";
import TrendingGrid from "@/components/TrendingGrid";
import UseCaseCard from "@/components/UseCaseCard";
import { useCases, hasPage } from "@/data/useCases";
import { BASE_URL, OG_IMAGE, canonicalFor, localePath, schemaLang, type Lang } from "@/i18n/lang";
import JsonLd from "@/components/JsonLd";
import { UI } from "@/i18n/ui";
import { BREVO_FORM_ACTION_EN } from "@/config/brevo";

const byNewest = (a: { dateAdded?: string }, b: { dateAdded?: string }) =>
  new Date(b.dateAdded ?? "2000-01-01").getTime() -
  new Date(a.dateAdded ?? "2000-01-01").getTime();

const T = {
  no: {
    h1: "Lær å bruke AI-agenter i hverdagen",
    count: (n: number) => `${n} eksempler forklart på norsk, med forslag du kan kopiere.`,
    trending: "Trender i dag",
    latest: "Nyeste eksempler",
    seeAll: "Se alle",
    allCard: ["Se alle nye eksempler", "Nye saker legges ut hver dag."],
    letterTitle: "Vil du ha fem slike eksempler i uken?",
    letterText: "Gratis nyhetsbrev med nye eksempler og ferdige forslag. Meld deg av når som helst.",
    letterCta: "Meld meg på",
    letterImg: "/bilder/nyhetsbrev.jpg",
    letterAlt: "Et nyhetsbrev fra Agentverden med fem nye eksempler og lenker til hver sak",
    letterCaption: "Eksempel på nyhetsbrevet",
    safe: ["Agenten skal alltid vente på ditt ja.", "Forslagene våre ber agenten vise deg hva den vil gjøre før noe sendes eller kjøpes."],
  },
  en: {
    h1: "Learn to use AI agents in everyday life",
    count: (n: number) => `${n} examples explained in plain language, with prompts you can copy.`,
    trending: "Trending today",
    latest: "Latest examples",
    seeAll: "See all",
    allCard: ["See all new examples", "New examples are added every day."],
    letterTitle: "Want five examples like these every week?",
    letterText: "A free newsletter with new examples and ready-made prompts. Unsubscribe at any time.",
    letterCta: "Sign me up",
    letterImg: "/bilder/nyhetsbrev-en.jpg",
    letterAlt: "An Agentverden newsletter with five new examples and a link to each one",
    letterCaption: "A sample of the newsletter",
    safe: ["The agent should always wait for your yes.", "Our prompts ask the agent to show you what it plans to do before anything is sent or bought."],
  },
};

export function homeMetadata(lang: Lang): Metadata {
  return { alternates: canonicalFor(lang, "/") };
}

// adPreview=true viser alle annonseplassene som tomme, merkede plasser.
// Brukes bare av forhåndsvisningen /sponsor/plasser/.
export default function HomeView({ lang, adPreview = false }: { lang: Lang; adPreview?: boolean }) {
  const t = T[lang];
  // Påmeldingen vises på engelsk når det engelske Brevo-skjemaet finnes.
  const signup = lang === "no" || Boolean(BREVO_FORM_ACTION_EN);
  const href = (p: string) => localePath(lang, p);
  const withPage = [...useCases].sort(byNewest).filter(hasPage);
  const trending = useCases.filter((u) => u.trending);
  // Et sponset eksempel tar plassen til det sjuende kortet, så rutenettet går opp.
  const showSponsored = adPreview || Boolean(ads.sponsetEksempel);
  const latest = withPage.slice(0, showSponsored ? 6 : 7);

  const siteLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${BASE_URL}/#organization`,
        name: "Agentverden",
        url: `${BASE_URL}/`,
        logo: `${BASE_URL}/email/agentverden-logo.png`,
      },
      {
        "@type": "WebSite",
        "@id": `${BASE_URL}${href("/")}#website`,
        name: "Agentverden",
        url: `${BASE_URL}${href("/")}`,
        description: UI[lang].tagline,
        inLanguage: schemaLang[lang],
        image: OG_IMAGE.url,
        publisher: { "@id": `${BASE_URL}/#organization` },
      },
    ],
  };

  return (
    <main className="home">
      {!adPreview && <JsonLd data={siteLd} />}
      <div className="container">
        <AdBanner slot="topp" lang={lang} preview={adPreview} />
        <section className="home-search" aria-labelledby="home-h1">
          <h1 id="home-h1">{t.h1}</h1>
          <SiteSearch lang={lang} size="large" />
          <p className="home-search__count">{t.count(withPage.length)}</p>
          <CategoryTiles lang={lang} />
        </section>

        <EbookPromo lang={lang} signup={signup} />

        {trending.length > 0 && (
          <section className="home-section" aria-labelledby="trender">
            <div className="home-section__head">
              <h2 id="trender">{t.trending}</h2>
            </div>
            <TrendingGrid
              candidates={withPage}
              fallbackIds={trending.map((u) => u.id)}
              listClassName="cards cards--two"
              lang={lang}
            />
          </section>
        )}

        <AdBanner slot="midt" lang={lang} preview={adPreview} />

        <section className="home-section" aria-labelledby="nyeste">
          <div className="home-section__head">
            <h2 id="nyeste">{t.latest}</h2>
            <Link href={href("/nytt")}>{t.seeAll}</Link>
          </div>
          <ul className="cards cards--four">
            {latest.slice(0, 2).map((u) => (
              <li key={u.id} style={{ display: "grid" }}>
                <UseCaseCard item={u} lang={lang} />
              </li>
            ))}
            <SponsoredExampleCard lang={lang} preview={adPreview} />
            {latest.slice(2).map((u) => (
              <li key={u.id} style={{ display: "grid" }}>
                <UseCaseCard item={u} lang={lang} />
              </li>
            ))}
            <li style={{ display: "grid" }}>
              <Link href={href("/nytt")} className="home-all">
                <strong>{t.allCard[0]}</strong>
                <span>{t.allCard[1]}</span>
              </Link>
            </li>
          </ul>
        </section>

        <section className="home-letter" aria-labelledby="brev">
          <div>
            <h2 id="brev">{t.letterTitle}</h2>
            <p>{t.letterText}</p>
            <a className="btn btn--primary" href={signup ? "#nyhetsbrev" : href("/ebok/")}>
              {t.letterCta}
            </a>
          </div>
          <figure className="home-letter__img">
            <div>
              <Image src={t.letterImg} alt={t.letterAlt} width={1200} height={1780} unoptimized />
            </div>
            <figcaption>{t.letterCaption}</figcaption>
          </figure>
        </section>

        <PartnerRow lang={lang} preview={adPreview} />

        <p className="home-safe">
          <strong>{t.safe[0]}</strong> {t.safe[1]}
        </p>
      </div>
    </main>
  );
}
