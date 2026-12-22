import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import NewsletterSignup from "@/components/NewsletterSignup";
import JsonLd from "@/components/JsonLd";
import { agents } from "@/data/agents";
import { useCases, hasPage, isReviewed, riskNotice } from "@/data/useCases";
import CopyButton from "@/components/CopyButton";
import AgentIcon from "@/components/AgentIcon";
import UseCaseGrid from "@/components/UseCaseGrid";
import { agentName, articleFor, categoryText, sourceDate, ucText } from "@/i18n/content";
import { seoTitle } from "@/data/seoTitles";
import { BASE_URL, OG_IMAGE, canonicalFor, localePath, metaDescription, pageTitle, schemaLang, type Lang } from "@/i18n/lang";
import { UI } from "@/i18n/ui";

const T = {
  no: {
    did: "Hva de gjorde",
    went: "Hvordan det gikk",
    know: "Verdt å vite",
    important: "Viktig:",
    try: "Prøv selv",
    source: (source: string, date: string | undefined, via: string | undefined) =>
      `Artikkelen er skrevet av Agentverden med egne ord, basert på offentlig informasjon fra ${source}${
        date ? ` (${date})` : ""
      }${via ? `. Saken ble funnet via ${via}` : ""}. Funksjoner og tilgjengelighet endrer seg raskt, så sjekk hva som gjelder nå. Innholdet er generell informasjon og ikke rådgivning. Les `,
    disclaimer: "ansvarsfraskrivelsen",
    more: "Mer fra Agentverden",
    related: "Flere lignende eksempler",
    allIn: (c: string) => `Alt i ${c}`,
  },
  en: {
    did: "What they did",
    went: "How it went",
    know: "Worth knowing",
    important: "Important:",
    try: "Try it yourself",
    source: (source: string, date: string | undefined, via: string | undefined) =>
      `Agentverden wrote this article in its own words, based on public information from ${source}${
        date ? ` (${date})` : ""
      }${via ? `. We found the story via ${via}` : ""}. Features and availability change quickly, so check what applies today. This is general information, not advice. Read the `,
    disclaimer: "disclaimer (in Norwegian)",
    more: "More from Agentverden",
    related: "More examples like this",
    allIn: (c: string) => `Everything in ${c}`,
  },
};

export const articleParams = () => useCases.filter(hasPage).map((u) => ({ slug: u.id }));

export function articleMetadata(slug: string, lang: Lang): Metadata {
  const item = useCases.find((u) => u.id === slug);
  if (!item || !hasPage(item)) return {};
  const text = ucText(item, lang);
  return {
    title: pageTitle(seoTitle(slug, lang) ?? text.title),
    description: metaDescription(articleFor(slug, lang)?.lead ?? text.description),
    alternates: canonicalFor(lang, `/bruk/${slug}/`),
    // Ikke gjennomgått av eier ennå: holdes utenfor søkemotorer, men
    // lenkene videre følges, så de gjennomgåtte sidene får verdien.
    ...(isReviewed(item) ? {} : { robots: { index: false, follow: true } }),
  };
}

export default function ArticleView({ slug, lang }: { slug: string; lang: Lang }) {
  const t = T[lang];
  const no = lang === "no";
  const href = (p: string) => localePath(lang, p);
  const item = useCases.find((u) => u.id === slug);
  if (!item || !hasPage(item)) notFound();
  const text = ucText(item, lang);
  const article = articleFor(slug, lang) ?? {
    lead: text.description,
    sections: [
      { heading: t.did, paragraphs: [text.whatTheyDid] },
      { heading: t.went, paragraphs: [text.howItWent] },
      { heading: t.know, paragraphs: [text.worthKnowing] },
    ]
      .filter((s) => s.paragraphs[0])
      .map((s) => ({ heading: s.heading, paragraphs: s.paragraphs as string[] })),
  };

  const category = categoryText(item.category, lang);
  const itemAgents = item.agents
    .map((a) => agents.find((x) => x.slug === a))
    .filter((a): a is (typeof agents)[number] => Boolean(a));

  // Relaterte use cases: samme kategori eller delt agent, kun sider som
  // faktisk eksisterer (hasPage), aldri saken selv. Gir interne lenker som
  // hjelper Google å finne/crawle flere sider, og holder leseren på siden.
  const related = useCases
    .filter((u) => u.id !== item.id && hasPage(u))
    .map((u) => {
      const sameCategory = u.category === item.category;
      const sharedAgents = u.agents.filter((a) => item.agents.includes(a)).length;
      return { u, score: (sameCategory ? 2 : 0) + sharedAgents };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .map((x) => x.u);

  const url = `${BASE_URL}${href(`/bruk/${slug}/`)}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: text.title,
    description: article.lead,
    inLanguage: schemaLang[lang],
    mainEntityOfPage: url,
    image: OG_IMAGE.url,
    ...(item.dateAdded ? { datePublished: item.dateAdded } : {}),
    author: { "@type": "Organization", name: "Agentverden" },
    publisher: { "@type": "Organization", name: "Agentverden", url: `${BASE_URL}/` },
  };
  const crumbs = [
    { name: UI[lang].home, url: `${BASE_URL}${href("/")}` },
    ...(category ? [{ name: category.name, url: `${BASE_URL}${href(`/emner/${category.slug}/`)}` }] : []),
    { name: text.title, url },
  ];
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: c.url })),
  };
  const notice = riskNotice(item, lang);

  return (
    <div className="container page">
      <main>
        <JsonLd data={jsonLd} />
        <JsonLd data={breadcrumbLd} />
        <div className="article">
          <article className="article__main">
            <nav className="crumbs" aria-label={UI[lang].crumbs}>
              <Link href={href("/")}>{UI[lang].home}</Link>
              {category && (
                <>
                  <span aria-hidden="true">/</span>
                  <Link href={href(`/emner/${category.slug}`)}>{category.name}</Link>
                </>
              )}
            </nav>
            <h1>{text.title}</h1>
            <div className="article__agents">
              {itemAgents.map((a) => (
                <Link key={a.slug} href={href(`/agenter/${a.slug}`)}>
                  <AgentIcon slug={a.slug} size={16} />
                  {agentName(a.slug, lang)}
                </Link>
              ))}
            </div>

            <p className="article__lead">{article.lead}</p>

            {notice && (
              <p role="note" className="notice">
                <strong>{t.important}</strong> {notice}
              </p>
            )}

            {article.sections.map((s) => (
              <section key={s.heading} className="article__section">
                <h2>{s.heading}</h2>
                {s.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </section>
            ))}

            {text.promptTemplate && (
              <section className="recipe" aria-labelledby="prov-selv">
                <h2 id="prov-selv" className="heading-stripe" style={{ fontSize: "var(--text-2xl)" }}>
                  {t.try}
                </h2>
                <p className="recipe__prompt">{text.promptTemplate}</p>
                <div className="recipe__actions">
                  <CopyButton text={text.promptTemplate} lang={lang} />
                </div>
              </section>
            )}

            <p className="article__source">
              {t.source(item.source, sourceDate(item, lang), item.curatedFrom)}
              <Link href="/ansvarsfraskrivelse" className="prose-link">
                {t.disclaimer}
              </Link>
              .
            </p>
          </article>

          <aside className="article__aside" aria-label={t.more}>
            {no ? (
              <>
                <div className="aside-box">
                  <h2>Fem nye eksempler i uken</h2>
                  <p>Gratis nyhetsbrev, og e-boka «10 ting nordmenn kan gjøre med AI i hverdagen» som takk.</p>
                  <a href="#nyhetsbrev" className="btn btn--primary btn--small">
                    Meld meg på
                  </a>
                </div>
                <div className="aside-box">
                  <h2>Har du prøvd noe lignende?</h2>
                  <p>Del erfaringen din, så kan den bli neste eksempel.</p>
                  <Link href="/send-inn" className="btn btn--quiet">
                    Send inn
                  </Link>
                </div>
              </>
            ) : (
              <div className="aside-box">
                <h2>New examples every day</h2>
                <p>We add new stories about what people do with AI agents, in English and Norwegian.</p>
                <Link href={href("/nytt")} className="btn btn--primary btn--small">
                  See the latest
                </Link>
              </div>
            )}
          </aside>
        </div>

        {related.length > 0 && (
          <section aria-labelledby="related-heading" className="section">
            <div className="section__head">
              <h2 id="related-heading">{t.related}</h2>
              {category && <Link href={href(`/emner/${category.slug}`)}>{t.allIn(category.name)}</Link>}
            </div>
            <UseCaseGrid items={related} listClassName="cards cards--four" lang={lang} />
          </section>
        )}

        {no && (
          <div className="section">
            <NewsletterSignup />
          </div>
        )}
      </main>
    </div>
  );
}
