import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import NewsletterSignup from "@/components/NewsletterSignup";
import JsonLd from "@/components/JsonLd";
import { agents } from "@/data/agents";
import { articles } from "@/data/articles";
import { categories } from "@/data/categories";
import { useCases, hasPage, isReviewed, riskNotice } from "@/data/useCases";
import CopyButton from "@/components/CopyButton";
import AgentIcon from "@/components/AgentIcon";
import UseCaseGrid from "@/components/UseCaseGrid";

export function generateStaticParams() {
  return useCases.filter(hasPage).map((u) => ({ slug: u.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = useCases.find((u) => u.id === slug);
  if (!item || !hasPage(item)) return {};
  return {
    title: item.title,
    description: articles[slug]?.lead ?? item.description,
    alternates: { canonical: `/bruk/${slug}/` },
    // Ikke gjennomgått av eier ennå: holdes utenfor søkemotorer.
    ...(isReviewed(item) ? {} : { robots: { index: false, follow: false } }),
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = useCases.find((u) => u.id === slug);
  if (!item || !hasPage(item)) notFound();
  const article = articles[slug] ?? {
    lead: item.description,
    sections: [
      { heading: "Hva de gjorde", paragraphs: [item.whatTheyDid] },
      { heading: "Hvordan det gikk", paragraphs: [item.howItWent] },
      { heading: "Verdt å vite", paragraphs: [item.worthKnowing] },
    ]
      .filter((s) => s.paragraphs[0])
      .map((s) => ({ heading: s.heading, paragraphs: s.paragraphs as string[] })),
  };

  const category = categories.find((c) => c.slug === item.category);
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

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: item.title,
    description: article.lead,
    inLanguage: "nb-NO",
    mainEntityOfPage: `https://agentverden.no/bruk/${slug}/`,
    author: { "@type": "Organization", name: "Agentverden" },
    publisher: { "@type": "Organization", name: "Agentverden", url: "https://agentverden.no/" },
  };

  return (
    <div className="container page">
      <main>
        <JsonLd data={jsonLd} />
        <div className="article">
          <article className="article__main">
            <nav className="crumbs" aria-label="Brødsmuler">
              <Link href="/">Forsiden</Link>
              {category && (
                <>
                  <span aria-hidden="true">/</span>
                  <Link href={`/emner/${category.slug}`}>{category.name}</Link>
                </>
              )}
            </nav>
            <h1>{item.title}</h1>
            <div className="article__agents">
              {itemAgents.map((a) => (
                <Link key={a.slug} href={`/agenter/${a.slug}`}>
                  <AgentIcon slug={a.slug} size={16} />
                  {a.name}
                </Link>
              ))}
            </div>

            <p className="article__lead">{article.lead}</p>

            {riskNotice(item) && (
              <p role="note" className="notice">
                <strong>Viktig:</strong> {riskNotice(item)}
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

            {item.promptTemplate && (
              <section className="recipe" aria-labelledby="prov-selv">
                <h2 id="prov-selv" className="heading-stripe" style={{ fontSize: "var(--text-2xl)" }}>
                  Prøv selv
                </h2>
                <p className="recipe__prompt">{item.promptTemplate}</p>
                <div className="recipe__actions">
                  <CopyButton text={item.promptTemplate} />
                </div>
              </section>
            )}

            <p className="article__source">
              Artikkelen er skrevet av Agentverden med egne ord, basert på
              offentlig informasjon fra {item.source}
              {item.sourceDate ? ` (${item.sourceDate})` : ""}
              {item.curatedFrom ? `. Saken ble funnet via ${item.curatedFrom}` : ""}. Funksjoner og
              tilgjengelighet endrer seg raskt, så sjekk hva som gjelder nå.
              Innholdet er generell informasjon og ikke rådgivning. Les{" "}
              <Link href="/ansvarsfraskrivelse" className="prose-link">
                ansvarsfraskrivelsen
              </Link>
              .
            </p>
          </article>

          <aside className="article__aside" aria-label="Mer fra Agentverden">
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
          </aside>
        </div>

        {related.length > 0 && (
          <section aria-labelledby="related-heading" className="section">
            <div className="section__head">
              <h2 id="related-heading">Flere lignende eksempler</h2>
              {category && <Link href={`/emner/${category.slug}`}>Alt i {category.name}</Link>}
            </div>
            <UseCaseGrid items={related} listClassName="cards cards--four" />
          </section>
        )}

        <div className="section">
          <NewsletterSignup />
        </div>
      </main>
    </div>
  );
}
