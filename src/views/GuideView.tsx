// Guider (pilarsider): lengre forklaringer som samler eksemplene rundt ett
// tema. Teksten ligger i src/data/guides.ts, på begge språk.
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Fragment } from "react";
import JsonLd from "@/components/JsonLd";
import NewsletterSignup from "@/components/NewsletterSignup";
import UseCaseGrid from "@/components/UseCaseGrid";
import { guides, type Guide } from "@/data/guides";
import { useCases, isReviewed } from "@/data/useCases";
import { pageLd } from "@/lib/pageLd";
import { BASE_URL, canonicalFor, localePath, metaDescription, pageTitle, schemaLang, type Lang } from "@/i18n/lang";
import { UI } from "@/i18n/ui";

const T = {
  no: {
    indexTitle: "Guider om AI-agenter og AI-assistenter",
    indexH1: "Guider",
    indexDesc: "Enkle guider på norsk: hva en AI-agent er, Claude eller ChatGPT, slik bruker du ChatGPT gratis, og ekte eksempler på AI i hverdagen.",
    indexLead: "Lengre forklaringer for deg som vil forstå mer før du prøver selv.",
    examples: "Eksempler fra katalogen",
    faq: "Spørsmål og svar",
    sources: "Kilder",
    updated: (d: string) => `Sist oppdatert ${d}.`,
    readGuide: "Les guiden",
    more: "Mer fra Agentverden",
  },
  en: {
    indexTitle: "Guides to AI agents and AI assistants",
    indexH1: "Guides",
    indexDesc: "Plain-language guides: what an AI agent is, Claude vs ChatGPT, how to use ChatGPT for everyday tasks, and real examples of AI agents in daily life.",
    indexLead: "Longer explanations for when you want to understand more before you try.",
    examples: "Examples from the catalogue",
    faq: "Questions and answers",
    sources: "Sources",
    updated: (d: string) => `Last updated ${d}.`,
    readGuide: "Read the guide",
    more: "More from Agentverden",
  },
};

function formatDate(iso: string, lang: Lang) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString(lang === "no" ? "nb-NO" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

// Avsnitt kan ha lenker skrevet som [tekst](/sti/). Interne stier får
// riktig språk automatisk; eksterne lenker åpnes som vanlig.
function Rich({ text, lang }: { text: string; lang: Lang }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((p, i) => {
        const m = p.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (!m) return <Fragment key={i}>{p}</Fragment>;
        const [, label, href] = m;
        return href.startsWith("/") ? (
          <Link key={i} href={localePath(lang, href)} className="prose-link">
            {label}
          </Link>
        ) : (
          <a key={i} href={href} className="prose-link" rel="noopener">
            {label}
          </a>
        );
      })}
    </>
  );
}

function examplesFor(ids: string[]) {
  return ids
    .map((id) => useCases.find((u) => u.id === id))
    .filter((u): u is (typeof useCases)[number] => Boolean(u && isReviewed(u)));
}

/* Oversikt */

export function guidesMetadata(lang: Lang): Metadata {
  return {
    title: pageTitle(T[lang].indexTitle),
    description: T[lang].indexDesc,
    alternates: canonicalFor(lang, "/guider/"),
  };
}

export function GuidesView({ lang }: { lang: Lang }) {
  const t = T[lang];
  return (
    <div className="container page">
      <main>
        <JsonLd data={pageLd({ lang, path: "/guider/", name: t.indexH1, description: t.indexDesc, type: "CollectionPage" })} />
        <header className="page-head">
          <h1>{t.indexH1}</h1>
          <p>{t.indexLead}</p>
        </header>
        <ul className="cards cards--two">
          {guides.map((g) => (
            <li key={g.slug} className="card">
              <h2 style={{ fontSize: "var(--text-xl)" }}>
                <Link href={localePath(lang, `/guider/${g.slug}/`)}>{g[lang].title}</Link>
              </h2>
              <p>{g[lang].description}</p>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}

/* Én guide */

export const guideParams = () => guides.map((g) => ({ slug: g.slug }));

export function guideMetadata(slug: string, lang: Lang): Metadata {
  const g = guides.find((x) => x.slug === slug);
  if (!g) return {};
  const text = g[lang];
  return {
    title: pageTitle(text.seoTitle ?? text.title),
    description: metaDescription(text.description),
    alternates: canonicalFor(lang, `/guider/${slug}/`),
    openGraph: { type: "article", title: text.seoTitle ?? text.title, description: text.description },
  };
}

function guideLd(g: Guide, lang: Lang) {
  const text = g[lang];
  const url = `${BASE_URL}${localePath(lang, `/guider/${g.slug}/`)}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: text.title,
        description: text.description,
        url,
        inLanguage: schemaLang[lang],
        datePublished: g.published,
        dateModified: g.updated,
        author: { "@type": "Organization", name: "Agentverden", url: `${BASE_URL}/` },
        publisher: { "@type": "Organization", name: "Agentverden", url: `${BASE_URL}/` },
      },
      {
        "@type": "FAQPage",
        mainEntity: text.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1") },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: UI[lang].home, item: `${BASE_URL}${localePath(lang, "/")}` },
          { "@type": "ListItem", position: 2, name: T[lang].indexH1, item: `${BASE_URL}${localePath(lang, "/guider/")}` },
          { "@type": "ListItem", position: 3, name: text.title, item: url },
        ],
      },
    ],
  };
}

export function GuideView({ slug, lang }: { slug: string; lang: Lang }) {
  const t = T[lang];
  const g = guides.find((x) => x.slug === slug);
  if (!g) notFound();
  const text = g[lang];
  const others = guides.filter((x) => x.slug !== slug);
  return (
    <div className="container page">
      <main>
        <JsonLd data={guideLd(g, lang)} />
        <div className="article">
          <article className="article__main">
            <nav className="crumbs" aria-label={UI[lang].crumbs}>
              <Link href={localePath(lang, "/")}>{UI[lang].home}</Link>
              <span aria-hidden="true">/</span>
              <Link href={localePath(lang, "/guider/")}>{t.indexH1}</Link>
            </nav>
            <h1>{text.title}</h1>
            <p className="article__lead">
              <Rich text={text.lead} lang={lang} />
            </p>

            {text.sections.map((s) => {
              const items = s.examples ? examplesFor(s.examples) : [];
              return (
                <section key={s.heading} className="article__section">
                  <h2>{s.heading}</h2>
                  {s.paragraphs?.map((p, i) => (
                    <p key={i}>
                      <Rich text={p} lang={lang} />
                    </p>
                  ))}
                  {s.list && (
                    <ul className="guide-list">
                      {s.list.map((li, i) => (
                        <li key={i}>
                          <Rich text={li} lang={lang} />
                        </li>
                      ))}
                    </ul>
                  )}
                  {s.after?.map((p, i) => (
                    <p key={`a${i}`}>
                      <Rich text={p} lang={lang} />
                    </p>
                  ))}
                  {items.length > 0 && (
                    <div className="guide-examples">
                      <UseCaseGrid items={items} lang={lang} />
                    </div>
                  )}
                </section>
              );
            })}

            <section className="article__section" aria-labelledby="faq">
              <h2 id="faq">{t.faq}</h2>
              <dl className="faq">
                {text.faq.map((f) => (
                  <div key={f.q}>
                    <dt>{f.q}</dt>
                    <dd>
                      <Rich text={f.a} lang={lang} />
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            {g.sources.length > 0 && (
              <section className="article__section">
                <h2>{t.sources}</h2>
                <ul className="guide-list">
                  {g.sources.map((s) => (
                    <li key={s.url}>
                      <a href={s.url} className="prose-link" rel="noopener">
                        {s.label[lang]}
                      </a>
                      {s.checked && <> ({lang === "no" ? "sjekket" : "checked"} {formatDate(s.checked, lang)})</>}
                    </li>
                  ))}
                </ul>
              </section>
            )}
            <p className="article__source">{t.updated(formatDate(g.updated, lang))}</p>
          </article>

          <aside className="article__aside" aria-label={t.more}>
            <div className="aside-box">
              <h2>{lang === "no" ? "Flere guider" : "More guides"}</h2>
              <ul className="guide-list">
                {others.map((o) => (
                  <li key={o.slug}>
                    <Link href={localePath(lang, `/guider/${o.slug}/`)} className="prose-link">
                      {o[lang].title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
        <div className="section">
          <NewsletterSignup lang={lang} />
        </div>
      </main>
    </div>
  );
}
