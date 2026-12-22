// Oversiktssidene: emner, ett emne, agenter, én agent og «Nytt».
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import AgentIcon from "@/components/AgentIcon";
import JsonLd from "@/components/JsonLd";
import { pageLd } from "@/lib/pageLd";
import NewsletterSignup from "@/components/NewsletterSignup";
import UseCaseGrid from "@/components/UseCaseGrid";
import { agents, agentSeo } from "@/data/agents";
import { guides } from "@/data/guides";
import { categories } from "@/data/categories";
import { useCases, hasPage, isReviewed } from "@/data/useCases";
import { agentName, categoryText, ucText } from "@/i18n/content";
import { BASE_URL, canonicalFor, localePath, pageTitle, schemaLang, type Lang, metaDescription } from "@/i18n/lang";
import { UI } from "@/i18n/ui";

const T = {
  no: {
    topicsTitle: "Alle emner",
    topicsDesc: "Finn ekte eksempler på bruk av AI-agenter etter tema: hus og hverdag, penger, jobb, reise, innhold og mer. Forklart på norsk.",
    topicsH1: "Emner",
    topicsLead: "Finn eksempler etter hva du vil ha hjelp til.",
    topicSchema: (n: string) => `${n}: eksempler på bruk av AI-agenter`,
    noneInTopic: "Ingen use cases registrert i dette emnet ennå.",
    agentsTitle: "AI-verktøy og AI-assistenter med eksempler",
    agentsDesc: "Alle AI-agentene vi dekker på Agentverden, som ChatGPT, Claude, Gemini og n8n, med ekte eksempler på hva folk bruker dem til.",
    agentsH1: "Agenter",
    agentsLead: "Se hva folk gjør med hver av AI-agentene vi følger med på.",
    agentDesc: (n: number, name: string) =>
      `${n} ${n === 1 ? "eksempel" : "eksempler"} på hva folk faktisk gjør med ${name}, forklart på norsk med tips til hvordan du kan prøve selv.`,
    agentCount: (n: number) => `${n} use case${n === 1 ? "" : "s"}`,
    noneForAgent: "Ingen use cases registrert for denne agenten ennå.",
    newsTitle: "Nytt",
    newsDesc: "De nyeste eksemplene på hvordan folk bruker AI-agenter i hverdagen og på jobb, lagt til på Agentverden.",
    newsH1: "Nyeste use cases",
    newsLead: (n: number) => `Alle ${n} eksemplene, de nyeste først.`,
    examplesH2: "Eksempler",
    agentH2: (name: string) => `Eksempler med ${name}`,
    allH2: "Alle eksempler",
  },
  en: {
    topicsTitle: "All topics",
    topicsDesc: "Every topic on Agentverden, with real examples of people using AI agents.",
    topicsH1: "Topics",
    topicsLead: "Find examples by what you want help with.",
    topicSchema: (n: string) => `${n}: examples of using AI agents`,
    noneInTopic: "No examples in this topic yet.",
    agentsTitle: "AI agents and assistants: real use cases",
    agentsDesc: "Every AI agent we cover on Agentverden, such as ChatGPT, Claude, Gemini and n8n, with real examples of what people use them for.",
    agentsH1: "Agents",
    agentsLead: "See what people do with each of the AI agents we follow.",
    agentDesc: (n: number, name: string) =>
      `${n} real example${n === 1 ? "" : "s"} of what people actually do with ${name}, explained in plain language with tips for trying it yourself.`,
    agentCount: (n: number) => `${n} example${n === 1 ? "" : "s"}`,
    noneForAgent: "No examples for this agent yet.",
    newsTitle: "Latest",
    newsDesc: "The newest examples of AI agents in use, added to Agentverden.",
    newsH1: "Latest examples",
    newsLead: (n: number) => `All ${n} examples, newest first.`,
    examplesH2: "Examples",
    agentH2: (name: string) => `${name} use cases`,
    allH2: "All examples",
  },
};

function itemList(items: typeof useCases, lang: Lang) {
  return {
    "@type": "ItemList",
    numberOfItems: items.length,
    itemListElement: items.map((u, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: ucText(u, lang).title,
      ...(isReviewed(u) ? { url: `${BASE_URL}${localePath(lang, `/bruk/${u.id}/`)}` } : {}),
    })),
  };
}

/* Emner */

export function topicsMetadata(lang: Lang): Metadata {
  return { title: T[lang].topicsTitle, description: T[lang].topicsDesc, alternates: canonicalFor(lang, "/emner/") };
}

export function TopicsView({ lang }: { lang: Lang }) {
  const t = T[lang];
  return (
    <div className="container page">
      <main>
        <JsonLd data={pageLd({ lang, path: "/emner/", name: t.topicsH1, description: t.topicsDesc, type: "CollectionPage" })} />
        <header className="page-head">
          <h1>{t.topicsH1}</h1>
          <p>{t.topicsLead}</p>
        </header>
        <ul className="shelf">
          {categories.map((c) => {
            const n = useCases.filter((u) => u.category === c.slug).length;
            const text = categoryText(c.slug, lang)!;
            return (
              <li key={c.slug}>
                <Link href={localePath(lang, `/emner/${c.slug}`)}>
                  <strong>{text.name}</strong>
                  <small>{text.description}</small>
                  <span className="shelf__count">{UI[lang].examples(n)}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </main>
    </div>
  );
}

export const topicParams = () => categories.map((c) => ({ slug: c.slug }));

export function topicMetadata(slug: string, lang: Lang): Metadata {
  const c = categoryText(slug, lang);
  if (!c) return {};
  const extra =
    lang === "no"
      ? "Konkrete eksempler på hvordan folk bruker AI-agenter til dette, forklart på norsk."
      : "Real examples of how people use AI agents for this, explained in plain language.";
  return {
    title: c.name,
    description: metaDescription(`${c.description} ${extra}`),
    alternates: canonicalFor(lang, `/emner/${slug}/`),
  };
}

export function TopicView({ slug, lang }: { slug: string; lang: Lang }) {
  const t = T[lang];
  const category = categoryText(slug, lang);
  if (!category) notFound();
  const items = useCases.filter((u) => u.category === slug);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: t.topicSchema(category.name),
    description: category.description,
    url: `${BASE_URL}${localePath(lang, `/emner/${slug}/`)}`,
    inLanguage: schemaLang[lang],
    isPartOf: { "@type": "WebSite", name: "Agentverden", url: `${BASE_URL}/` },
    mainEntity: itemList(items, lang),
  };
  return (
    <div className="container page">
      <main>
        <JsonLd data={jsonLd} />
        <header className="page-head">
          <nav className="crumbs" aria-label={UI[lang].crumbs}>
            <Link href={localePath(lang, "/")}>{UI[lang].home}</Link>
            <span aria-hidden="true">/</span>
            <Link href={localePath(lang, "/emner")}>{UI[lang].topics}</Link>
          </nav>
          <h1>{category.name}</h1>
          <p>{category.description}</p>
          <p className="shelf__count">{UI[lang].examples(items.length)}</p>
        </header>
        <h2 className="visually-hidden">{t.examplesH2}</h2>
        {items.length > 0 ? (
          <UseCaseGrid items={items} lang={lang} />
        ) : (
          <p className="text-sm text-neutral-500">{t.noneInTopic}</p>
        )}
        {lang === "no" && (
          <div className="section">
            <NewsletterSignup />
          </div>
        )}
      </main>
    </div>
  );
}

/* Agenter */

export function agentsMetadata(lang: Lang): Metadata {
  return { title: T[lang].agentsTitle, description: T[lang].agentsDesc, alternates: canonicalFor(lang, "/agenter/") };
}

export function AgentsView({ lang }: { lang: Lang }) {
  const t = T[lang];
  return (
    <div className="container page">
      <main>
        <JsonLd data={pageLd({ lang, path: "/agenter/", name: t.agentsH1, description: t.agentsDesc, type: "CollectionPage" })} />
        <header className="page-head">
          <h1>{t.agentsH1}</h1>
          <p>{t.agentsLead}</p>
        </header>
        <ul className="shelf">
          {agents.map((a) => {
            const n = useCases.filter((u) => hasPage(u) && u.agents.includes(a.slug)).length;
            return (
              <li key={a.slug}>
                <Link href={localePath(lang, `/agenter/${a.slug}`)}>
                  <span className="flex items-center gap-3">
                    <AgentIcon slug={a.slug} size={32} />
                    <strong>{agentName(a.slug, lang)}</strong>
                  </span>
                  <span className="shelf__count">{UI[lang].articlesCount(n)}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </main>
    </div>
  );
}

export const agentParams = () => agents.map((a) => ({ slug: a.slug }));

export function agentMetadata(slug: string, lang: Lang): Metadata {
  const agent = agents.find((a) => a.slug === slug);
  if (!agent) return {};
  const n = useCases.filter((u) => u.agents.includes(slug)).length;
  return {
    title: pageTitle(agentSeo[slug]?.[lang].title ?? agentName(slug, lang)),
    description: metaDescription(
      `${agentSeo[slug]?.[lang].lead ?? ""} ${T[lang].agentDesc(n, agentName(slug, lang))}`,
    ),
    alternates: canonicalFor(lang, `/agenter/${slug}/`),
  };
}

export function AgentView({ slug, lang }: { slug: string; lang: Lang }) {
  const t = T[lang];
  const agent = agents.find((a) => a.slug === slug);
  if (!agent) notFound();
  const name = agentName(slug, lang);
  const items = useCases.filter((u) => u.agents.includes(slug));
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: t.topicSchema(name),
    url: `${BASE_URL}${localePath(lang, `/agenter/${slug}/`)}`,
    inLanguage: schemaLang[lang],
    isPartOf: { "@type": "WebSite", name: "Agentverden", url: `${BASE_URL}/` },
    mainEntity: itemList(items, lang),
  };
  return (
    <div className="container page">
      <main>
        <JsonLd data={jsonLd} />
        <header className="page-head">
          <nav className="crumbs" aria-label={UI[lang].crumbs}>
            <Link href={localePath(lang, "/")}>{UI[lang].home}</Link>
            <span aria-hidden="true">/</span>
            <Link href={localePath(lang, "/agenter")}>{UI[lang].agents}</Link>
          </nav>
          <h1 className="flex items-center gap-3">
            <AgentIcon slug={agent.slug} size={44} />
            {name}
          </h1>
          {agentSeo[slug] && <p>{agentSeo[slug][lang].lead}</p>}
          <p className="shelf__count">{t.agentCount(items.length)}</p>
        </header>
        <h2 className="section-title">{t.agentH2(name)}</h2>
        {items.length > 0 ? (
          <UseCaseGrid items={items} lang={lang} />
        ) : (
          <p className="text-sm text-neutral-500">{t.noneForAgent}</p>
        )}
        {guides.some((g) => g.agents.includes(slug)) && (
          <section className="section">
            <h2 className="section-title">{lang === "no" ? "Les også" : "Read next"}</h2>
            <ul className="guide-list">
              {guides
                .filter((g) => g.agents.includes(slug))
                .map((g) => (
                  <li key={g.slug}>
                    <Link href={localePath(lang, `/guider/${g.slug}/`)} className="prose-link">
                      {g[lang].title}
                    </Link>
                  </li>
                ))}
            </ul>
          </section>
        )}
        {lang === "no" && (
          <div className="section">
            <NewsletterSignup />
          </div>
        )}
      </main>
    </div>
  );
}

/* Nytt */

export function newsMetadata(lang: Lang): Metadata {
  return { title: T[lang].newsTitle, description: T[lang].newsDesc, alternates: canonicalFor(lang, "/nytt/") };
}

export function NewsView({ lang }: { lang: Lang }) {
  const t = T[lang];
  const sorted = [...useCases].sort(
    (a, b) =>
      (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0) ||
      (b.dateAdded ?? "").localeCompare(a.dateAdded ?? ""),
  );
  return (
    <div className="container page">
      <main>
        <JsonLd data={pageLd({ lang, path: "/nytt/", name: t.newsH1, description: t.newsDesc, type: "CollectionPage" })} />
        <header className="page-head">
          <h1>{t.newsH1}</h1>
          <p>{t.newsLead(sorted.length)}</p>
        </header>
        <h2 className="visually-hidden">{t.allH2}</h2>
        <UseCaseGrid items={sorted} lang={lang} />
      </main>
    </div>
  );
}
