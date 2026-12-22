// «Verktøy vi anbefaler» og «Om», på begge språk.
import Link from "next/link";
import type { Metadata } from "next";
import { toolRecommendations } from "@/data/toolRecommendations";
import { toolText } from "@/i18n/content";
import { canonicalFor, localePath, type Lang } from "@/i18n/lang";
import JsonLd from "@/components/JsonLd";
import { pageLd } from "@/lib/pageLd";

const TOOLS = {
  no: {
    title: "Verktøy vi anbefaler",
    desc: "AI- og automasjonsverktøy vi selv bruker eller har vurdert, rangert etter relevans for norske/nordiske brukere.",
    lead: "Vi har rangert ti internasjonale AI- og automasjonsselskaper etter hvor relevante de er for norske og nordiske brukere, basert på norsk språkstøtte og hvor dataene faktisk lagres. Disse fem skiller seg klart ut.",
    noticeStrong: "Reklame og annonse:",
    notice:
      "Denne siden omtaler verktøy vi kan ha eller får en provisjonsavtale med. Der en lenke under er en aktiv affiliate-lenke, er den tydelig merket «Reklame». Du betaler ikke mer selv om vi tjener provisjon.",
    nordic: "Nordisk relevans:",
    tryIt: (n: string) => `Prøv ${n}`,
    visit: "Besøk nettsiden",
    ad: "Reklame",
    sources: "Kilder og detaljert begrunnelse per verktøy i vår",
    disclaimer: "ansvarsfraskrivelse",
    updated: ". Sist oppdatert: oktober 2026.",
  },
  en: {
    title: "Tools we recommend",
    desc: "AI and automation tools we use ourselves or have assessed, ranked by how useful they are for users in Norway and the Nordics.",
    lead: "We ranked ten international AI and automation companies by how well they suit users in Norway and the rest of the Nordics, looking at Norwegian language support and where the data is actually stored. These five clearly stood out.",
    noticeStrong: "Advertising:",
    notice:
      "This page covers tools we may have, or may get, a commission agreement with. Where a link below is an active affiliate link, it is clearly marked “Ad”. You do not pay more if we earn a commission.",
    nordic: "Nordic relevance:",
    tryIt: (n: string) => `Try ${n}`,
    visit: "Visit the website",
    ad: "Ad",
    sources: "Sources and the detailed reasoning for each tool are in our",
    disclaimer: "disclaimer (in Norwegian)",
    updated: ". Last updated: October 2026.",
  },
};

export function toolsMetadata(lang: Lang): Metadata {
  return { title: TOOLS[lang].title, description: TOOLS[lang].desc, alternates: canonicalFor(lang, "/verktoy/") };
}

export function ToolsView({ lang }: { lang: Lang }) {
  const t = TOOLS[lang];
  return (
    <div className="container page">
      <main>
        <JsonLd data={pageLd({ lang, path: "/verktoy/", name: t.title, description: t.desc })} />
        <header className="page-head">
          <h1>{t.title}</h1>
          <p>{t.lead}</p>
        </header>

        <p role="note" className="notice" style={{ marginBottom: "var(--space-xl)", maxWidth: "48rem" }}>
          <strong>{t.noticeStrong}</strong> {t.notice}
        </p>

        <ul className="cards">
          {toolRecommendations.map((tool) => {
            const isAffiliate = Boolean(tool.affiliateUrl);
            const href = tool.affiliateUrl ?? tool.officialUrl;
            const text = toolText(tool, lang);
            return (
              <li key={tool.slug} style={{ display: "grid" }}>
                <article className="tool">
                  <h2 className="heading-stripe" style={{ fontSize: "var(--text-xl)" }}>{tool.name}</h2>
                  <p className="tool__fact">{text.tagline}</p>
                  <p>{text.description}</p>
                  <p className="tool__fact">
                    {t.nordic} {text.nordicFact}
                  </p>
                  <p className="tool__link">
                    <a
                      href={href}
                      target="_blank"
                      rel={isAffiliate ? "sponsored noopener" : "noopener"}
                      className="btn btn--quiet"
                    >
                      {isAffiliate ? t.tryIt(tool.name) : t.visit}
                    </a>
                    {isAffiliate && <span className="tag">{t.ad}</span>}
                  </p>
                </article>
              </li>
            );
          })}
        </ul>

        <p className="article__source" style={{ marginTop: "var(--space-xl)" }}>
          {t.sources}{" "}
          <a href="/ansvarsfraskrivelse" className="prose-link">
            {t.disclaimer}
          </a>
          {t.updated}
        </p>
      </main>
    </div>
  );
}

const linkClass = "underline text-brand hover:text-brand-dark";
const h2Class = "text-lg font-semibold mt-8 mb-2 text-neutral-900";

export function aboutMetadata(lang: Lang): Metadata {
  return lang === "no"
    ? { title: "Om", description: "Hva Agentverden er, hvorfor det finnes, og hvordan vi finner, sjekker og skriver om eksemplene på AI-agenter i bruk.", alternates: canonicalFor(lang, "/om/") }
    : {
        title: "About",
        description: "What Agentverden is, why it exists, and how we find, check and write up the examples of AI agents in use.",
        alternates: canonicalFor(lang, "/om/"),
      };
}

export function AboutView({ lang }: { lang: Lang }) {
  if (lang === "en") {
    return (
      <div className="container page">
        <main className="max-w-2xl space-y-4 text-neutral-700">
          <JsonLd data={pageLd({ lang, path: "/om/", name: "About Agentverden", type: "AboutPage" })} />
          <h1 className="heading-stripe text-4xl sm:text-5xl mb-6 text-neutral-900">About Agentverden</h1>
          <p>
            Agentverden is a hand-picked collection of real things people do with AI agents. We look
            through X, Reddit, Hacker News and the rest of the open web every day, and we write up
            concrete examples you can check and borrow an idea from, instead of yet another list of
            generic “AI use cases”.
          </p>
          <p>
            The site started in Norway, and every story is written by us in our own words, first in
            Norwegian and then in English. The layout is inspired by{" "}
            <a href="https://agentusecases.ai" target="_blank" rel="noopener noreferrer" className={linkClass}>
              agentusecases.ai
            </a>
            , but the articles, prompts and logos are our own.
          </p>
          <h2 className={h2Class}>Read it in Norwegian</h2>
          <p>
            Every page has a Norwegian version. Use the language button at the top, or{" "}
            <Link href="/" className={linkClass}>
              go to the Norwegian front page
            </Link>
            . Our newsletter and free e-book are only available in Norwegian for now.
          </p>
          <h2 className={h2Class}>Latest examples</h2>
          <p>
            New stories are added every day.{" "}
            <Link href={localePath("en", "/nytt")} className={linkClass}>
              See all the examples
            </Link>
            .
          </p>
        </main>
      </div>
    );
  }
  return (
    <div className="container page">
      <main className="max-w-2xl space-y-4 text-neutral-700">
        <JsonLd data={pageLd({ lang, path: "/om/", name: "Om Agentverden", type: "AboutPage" })} />
        <h1 className="heading-stripe text-4xl sm:text-5xl mb-6 text-neutral-900">Om Agentverden</h1>
        <p>
          Agentverden er en kuratert katalog over ekte ting folk gjør med AI-agenter — samlet fra X,
          Reddit, Hacker News og resten av det åpne nettet hver eneste dag. Målet er enkelt: vise
          konkrete, etterprøvbare eksempler du kan stjele en idé fra, i stedet for enda en liste med
          generiske «AI use cases».
        </p>
        <p>
          Dette er en norsk, lokalt bygget prototype inspirert av{" "}
          <a href="https://agentusecases.ai" target="_blank" rel="noopener noreferrer" className={linkClass}>
            agentusecases.ai
          </a>
          . Strukturen er lik, men innholdet er skrevet om på norsk og logoene er egne.
        </p>
        <h2 className={h2Class}>Send inn en use case</h2>
        <p>
          Har du brukt AI til noe nyttig i hverdagen?{" "}
          <Link href="/send-inn" className={linkClass}>
            Send oss eksempelet ditt
          </Link>
          .
        </p>
        <h2 className={h2Class}>Nyhetsbrev og drift</h2>
        <p>
          Nyhetsbrevet kommer én gang i uken med fem nye eksempler.{" "}
          <Link href="/ebok/#nyhetsbrev" className={linkClass}>
            Meld deg på her
          </Link>
          , så får du også e-boken gratis.
        </p>
      </main>
    </div>
  );
}
