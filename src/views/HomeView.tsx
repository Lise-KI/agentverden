import Link from "next/link";
import type { Metadata } from "next";
import NewsletterSignup from "@/components/NewsletterSignup";
import TrendingGrid from "@/components/TrendingGrid";
import UseCaseCard from "@/components/UseCaseCard";
import RecipeBrowser, { type Recipe } from "@/components/RecipeBrowser";
import { useCases, hasPage } from "@/data/useCases";
import { categories } from "@/data/categories";
import { toolRecommendations } from "@/data/toolRecommendations";
import { agentName, categoryName, categoryText, toolText, ucSource, ucText } from "@/i18n/content";
import { BASE_URL, OG_IMAGE, canonicalFor, localePath, schemaLang, type Lang } from "@/i18n/lang";
import JsonLd from "@/components/JsonLd";
import { UI } from "@/i18n/ui";
import { BREVO_FORM_ACTION_EN } from "@/config/brevo";

// Emner for privatpersoner, som kokeboka på forsiden henter eksempler fra.
const HOME_TOPICS = ["penger-regninger", "hus-hverdag", "shopping-errend", "reise-bestilling"];

const byNewest = (a: { dateAdded?: string }, b: { dateAdded?: string }) =>
  new Date(b.dateAdded ?? "2000-01-01").getTime() -
  new Date(a.dateAdded ?? "2000-01-01").getTime();

const T = {
  no: {
    h1: "Lær å bruke AI-agenter i hverdagen",
    lead: "Konkrete eksempler forklart enkelt på norsk. Finn en idé, kopier forslaget og prøv selv.",
    points: [
      ["Ekte eksempler", "Hva folk faktisk bruker AI-agenter til"],
      ["Forklart på norsk", "Uten unødvendig fagspråk"],
      ["Klart til bruk", "Forslag og maler du kan kopiere"],
    ],
    issueAria: "Eksempel på nyhetsbrevet",
    issueCaption: "Dette fikk abonnentene sist",
    adSpot: "Annonseplass",
    issuePartner: "Én partner per brev, tydelig merket.",
    readMore: "Les mer",
    tryAria: "Prøv et eksempel",
    trending: "Trender i dag",
    browse: "Bla i emnene",
    orAgent: "Eller velg agent",
    latest: "Siste funn",
    seeAll: (n: number) => `Se alle ${n}`,
    adCardTitle: "Vis verktøyet ditt i et ekte eksempel",
    adCardDesc: "Samme format som eksemplene våre, alltid merket som annonse.",
    ruleTitle: "Agenten skal alltid vente på ditt ja",
    ruleText:
      "Forslagene våre ber agenten vise deg hva den vil gjøre før noe sendes eller kjøpes. Det er derfor de er trygge å prøve.",
    warningAria: "Til skrekk og advarsel",
    toolsTitle: "Verktøy vi anbefaler",
    toolsText:
      "Valgt for norsk språkstøtte og hvor dataene lagres. Lenker som gir oss provisjon, merkes «Reklame».",
    allTools: "Alle verktøy",
    toTool: (n: string) => `Til ${n}`,
    ad: "Reklame",
    ebookCover: "10 ting nordmenn kan gjøre med AI i hverdagen",
    ebookTitle: "Gratis e-bok: 10 ting du kan gjøre med AI i hverdagen",
    ebookText: "Ti hverdagslige oppgaver med ferdige forslag. Den kommer på e-post når du melder deg på.",
    ebookCta: "Jeg vil ha e-boka",
    partnerTitle: "Nå nordmenn som vil bruke AI",
    partnerText: "Tre plasser for partnere. Alle er tydelig merket som annonse og holdes adskilt fra eksemplene.",
    partners: [
      ["Sponset eksempel", "Ett eksempel i listen, med ditt verktøy i bruk."],
      ["Partner i nyhetsbrevet", "Én merket plass i det ukentlige brevet."],
      ["Sponsorfelt", "Logo og en kort tekst nederst på alle sider."],
    ],
    partnerCta: "Se formater og ta kontakt",
  },
  en: {
    h1: "Learn to use AI agents in everyday life",
    lead: "Real examples, explained simply. Find an idea, copy the prompt and try it yourself.",
    points: [
      ["Real examples", "What people actually use AI agents for"],
      ["Plain language", "No needless jargon"],
      ["Ready to use", "Prompts and templates you can copy"],
    ],
    issueAria: "A sample of the newsletter",
    issueCaption: "What subscribers got last time",
    adSpot: "Ad space",
    issuePartner: "One partner per issue, clearly marked.",
    readMore: "Read more (in Norwegian)",
    tryAria: "Try an example",
    trending: "Trending today",
    browse: "Browse the topics",
    orAgent: "Or pick an agent",
    latest: "Latest finds",
    seeAll: (n: number) => `See all ${n}`,
    adCardTitle: "Show your tool in a real example",
    adCardDesc: "The same format as our examples, always marked as an ad.",
    ruleTitle: "The agent should always wait for your yes",
    ruleText:
      "Our prompts ask the agent to show you what it plans to do before anything is sent or bought. That is what makes them safe to try.",
    warningAria: "A cautionary tale",
    toolsTitle: "Tools we recommend",
    toolsText:
      "Picked for Norwegian language support and for where the data is stored. Links that earn us a commission are marked “Ad”.",
    allTools: "All tools",
    toTool: (n: string) => `Visit ${n}`,
    ad: "Ad",
    ebookCover: "10 everyday things you can do with AI",
    ebookTitle: "Free e-book: 10 everyday things you can do with AI",
    ebookText: "Ten everyday tasks with ready-made prompts. It arrives by email when you sign up.",
    ebookCta: "I want the e-book",
    partnerTitle: "Reach people who want to use AI",
    partnerText: "Three spots for partners. Every one is clearly marked as an ad and kept apart from the examples.",
    partners: [
      ["Sponsored example", "One example in the list, with your tool in use."],
      ["Newsletter partner", "One marked spot in the weekly newsletter."],
      ["Sponsor bar", "Your logo and a short line at the bottom of every page."],
    ],
    partnerCta: "See formats and get in touch (in Norwegian)",
  },
};

export function homeMetadata(lang: Lang): Metadata {
  return { alternates: canonicalFor(lang, "/") };
}

export default function HomeView({ lang }: { lang: Lang }) {
  const t = T[lang];
  // Påmeldingen vises på engelsk når det engelske Brevo-skjemaet finnes.
  const signup = lang === "no" || Boolean(BREVO_FORM_ACTION_EN);
  const href = (p: string) => localePath(lang, p);
  const trending = useCases.filter((u) => u.trending);
  const sortedByDate = [...useCases].sort(byNewest);
  const withPage = sortedByDate.filter(hasPage);

  // Kokeboka: de nyeste sakene med ferdig forslag, fra hverdagsemnene.
  const recipes: Recipe[] = withPage
    .filter((u) => ucText(u, lang).promptTemplate && HOME_TOPICS.includes(u.category))
    .slice(0, 8)
    .map((u) => ({
      id: u.id,
      title: ucText(u, lang).title,
      category: u.category,
      categoryName: categoryName(u.category, lang),
      agentNames: u.agents.map((a) => agentName(a, lang)),
      source: ucSource(u, lang),
      prompt: ucText(u, lang).promptTemplate ?? "",
    }));
  const recipeTopics = HOME_TOPICS.filter((x) => recipes.some((r) => r.category === x)).map(
    (slug) => ({ slug, name: categoryName(slug, lang).split(/[,&]/)[0].trim() }),
  );

  const topicCounts = categories
    .map((c) => ({ ...categoryText(c.slug, lang)!, n: useCases.filter((u) => u.category === c.slug).length }))
    .filter((c) => c.n > 0)
    .sort((a, b) => b.n - a.n);

  const latest = withPage.slice(0, 7);
  const issue = withPage.slice(0, 3);
  const warning = useCases.find((u) => u.id === "bestill-varer-via-alexa-ved-hjelp-av-en-andre-bot");
  const tools = ["n8n", "make", "elevenlabs"]
    .map((s) => toolRecommendations.find((x) => x.slug === s))
    .filter((x): x is (typeof toolRecommendations)[number] => Boolean(x));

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
    <main>
      <JsonLd data={siteLd} />
      <section className="hero">
        <div className="container hero__inner">
          <div className="hero__text">
            <h1>{t.h1}</h1>
            <p className="lead">{t.lead}</p>
            {signup ? (
              <NewsletterSignup variant="hero" lang={lang} />
            ) : (
              <p>
                <Link href={href("/nytt")} className="btn btn--primary">
                  {UI.en.headerCta.label}
                </Link>
              </p>
            )}
            <ul className="hero__points">
              {t.points.map(([strong, rest]) => (
                <li key={strong}>
                  <strong>{strong}</strong>
                  {rest}
                </li>
              ))}
            </ul>
          </div>
          <figure className="issue" aria-label={t.issueAria}>
              <figcaption>{t.issueCaption}</figcaption>
              <ol>
                {issue.map((u) => (
                  <li key={u.id}>
                    <Link href={href(`/bruk/${u.id}`)}>{ucText(u, lang).title}</Link>
                    <span>{categoryName(u.category, lang)}</span>
                  </li>
                ))}
              </ol>
              <div className="issue__partner">
                <span className="tag">{t.adSpot}</span>
                <p>
                  {t.issuePartner}{" "}
                  <Link href="/sponsor" className="prose-link">
                    {t.readMore}
                  </Link>
                </p>
              </div>
            </figure>
        </div>
      </section>

      {recipes.length > 0 && (
        <section className="container section" aria-label={t.tryAria}>
          <RecipeBrowser recipes={recipes} topics={recipeTopics} lang={lang} />
        </section>
      )}

      {trending.length > 0 && (
        <section id="eksempler" className="container section" aria-labelledby="trender">
          <div className="section__head">
            <h2 id="trender">{t.trending}</h2>
          </div>
          <TrendingGrid
            candidates={useCases.filter(hasPage)}
            fallbackIds={trending.map((u) => u.id)}
            listClassName="cards cards--two"
            lang={lang}
          />
        </section>
      )}

      <section className="container section" aria-labelledby="emner">
        <div className="section__head">
          <h2 id="emner">{t.browse}</h2>
          <Link href={href("/agenter")}>{t.orAgent}</Link>
        </div>
        <ul className="shelf">
          {topicCounts.map((c) => (
            <li key={c.slug}>
              <Link href={href(`/emner/${c.slug}`)}>
                <strong>{c.name}</strong>
                <small>{c.description}</small>
                <span className="shelf__count">{UI[lang].examples(c.n)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="container section" aria-labelledby="siste">
        <div className="section__head">
          <h2 id="siste">{t.latest}</h2>
          <Link href={href("/nytt")}>{t.seeAll(useCases.length)}</Link>
        </div>
        <ul className="cards">
          {latest.slice(0, 2).map((u) => (
            <li key={u.id} style={{ display: "grid" }}>
              <UseCaseCard item={u} lang={lang} />
            </li>
          ))}
          <li style={{ display: "grid" }}>
            <article className="card card--open">
              <p className="card__topic">
                <span className="tag">{t.adSpot}</span>
              </p>
              <h3>
                <Link href="/sponsor">{t.adCardTitle}</Link>
              </h3>
              <p className="card__desc">{t.adCardDesc}</p>
            </article>
          </li>
          {latest.slice(2).map((u) => (
            <li key={u.id} style={{ display: "grid" }}>
              <UseCaseCard item={u} lang={lang} />
            </li>
          ))}
        </ul>
      </section>

      <section className="rule-band" aria-labelledby="regel">
        <div className="container rule-band__inner">
          <div>
            <h2 id="regel">{t.ruleTitle}</h2>
            <p>{t.ruleText}</p>
          </div>
          {warning && (
            <aside className="rule-band__story" aria-label={t.warningAria}>
              <h3>
                <Link href={href(`/bruk/${warning.id}`)}>{ucText(warning, lang).title}</Link>
              </h3>
              <p>{ucText(warning, lang).description}</p>
            </aside>
          )}
        </div>
      </section>

      {tools.length > 0 && (
        <section className="container section" aria-labelledby="verktoy">
          <div className="tools__head">
            <h2 id="verktoy" className="section-title">
              {t.toolsTitle}
            </h2>
            <p>
              {t.toolsText} <Link href={href("/verktoy")}>{t.allTools}</Link>
            </p>
          </div>
          <ul className="cards">
            {tools.map((tool) => {
              const isAffiliate = Boolean(tool.affiliateUrl);
              const text = toolText(tool, lang);
              return (
                <li key={tool.slug} style={{ display: "grid" }}>
                  <article className="tool">
                    <h3>{tool.name}</h3>
                    <p>{text.tagline}.</p>
                    <p className="tool__fact">{text.nordicFact}</p>
                    <p className="tool__link">
                      <a
                        className="btn btn--quiet"
                        href={tool.affiliateUrl ?? tool.officialUrl}
                        target="_blank"
                        rel={isAffiliate ? "sponsored noopener" : "noopener"}
                      >
                        {t.toTool(tool.name)}
                      </a>
                      {isAffiliate && <span className="tag">{t.ad}</span>}
                    </p>
                  </article>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <section className="ebook" aria-labelledby="ebok">
        <div className="container ebook__inner">
          <div className="ebook__cover" aria-hidden="true">
            <span>Agentverden</span>
            <span>{t.ebookCover}</span>
          </div>
          <div className="ebook__text">
            <h2 id="ebok">{t.ebookTitle}</h2>
            <p>{t.ebookText}</p>
            <a className="btn btn--primary" href={signup ? "#nyhetsbrev" : href("/ebok/")}>
              {t.ebookCta}
            </a>
          </div>
        </div>
      </section>

      <section className="container section" aria-labelledby="annonser">
        <div className="partner__head">
          <h2 id="annonser" className="section-title">
            {t.partnerTitle}
          </h2>
          <p>{t.partnerText}</p>
        </div>
        <ul className="partner__list">
          {t.partners.map(([h, d]) => (
            <li key={h}>
              <h3>{h}</h3>
              <p>{d}</p>
            </li>
          ))}
        </ul>
        <Link href="/sponsor" className="btn btn--quiet">
          {t.partnerCta}
        </Link>
      </section>
    </main>
  );
}
