import Link from "next/link";
import NewsletterSignup from "@/components/NewsletterSignup";
import TrendingGrid from "@/components/TrendingGrid";
import UseCaseCard from "@/components/UseCaseCard";
import RecipeBrowser, { type Recipe } from "@/components/RecipeBrowser";
import { useCases, hasPage } from "@/data/useCases";
import { categories } from "@/data/categories";
import { agents } from "@/data/agents";
import { toolRecommendations } from "@/data/toolRecommendations";

// Emner for privatpersoner, som kokeboka på forsiden henter eksempler fra.
const HOME_TOPICS = ["penger-regninger", "hus-hverdag", "shopping-errend", "reise-bestilling"];

const byNewest = (a: { dateAdded?: string }, b: { dateAdded?: string }) =>
  new Date(b.dateAdded ?? "2000-01-01").getTime() -
  new Date(a.dateAdded ?? "2000-01-01").getTime();

const categoryName = (slug: string) => categories.find((c) => c.slug === slug)?.name ?? slug;
const agentName = (slug: string) => agents.find((a) => a.slug === slug)?.name ?? slug;

export default function Home() {
  const trending = useCases.filter((u) => u.trending);
  const sortedByDate = [...useCases].sort(byNewest);
  const withPage = sortedByDate.filter(hasPage);

  // Kokeboka: de nyeste sakene med ferdig forslag, fra hverdagsemnene.
  const recipes: Recipe[] = withPage
    .filter((u) => u.promptTemplate && HOME_TOPICS.includes(u.category))
    .slice(0, 8)
    .map((u) => ({
      id: u.id,
      title: u.title,
      category: u.category,
      categoryName: categoryName(u.category),
      agentNames: u.agents.map(agentName),
      source: u.sourceDate ? `${u.source}, ${u.sourceDate}` : u.source,
      prompt: u.promptTemplate ?? "",
    }));
  const recipeTopics = HOME_TOPICS.filter((t) => recipes.some((r) => r.category === t)).map(
    (slug) => ({ slug, name: categoryName(slug).split(/[,&]/)[0].trim() }),
  );

  const topicCounts = categories
    .map((c) => ({ ...c, n: useCases.filter((u) => u.category === c.slug).length }))
    .filter((c) => c.n > 0)
    .sort((a, b) => b.n - a.n);

  const latest = withPage.slice(0, 7);
  const issue = withPage.slice(0, 3);
  const warning = useCases.find((u) => u.id === "bestill-varer-via-alexa-ved-hjelp-av-en-andre-bot");
  const tools = ["n8n", "make", "elevenlabs"]
    .map((s) => toolRecommendations.find((t) => t.slug === s))
    .filter((t): t is (typeof toolRecommendations)[number] => Boolean(t));

  return (
    <main>
      <section className="hero">
        <div className="container hero__inner">
          <div className="hero__text">
            <h1>Lær å bruke AI-agenter i hverdagen</h1>
            <p className="lead">
              Konkrete eksempler forklart enkelt på norsk. Finn en idé, kopier forslaget og prøv selv.
            </p>
            <NewsletterSignup variant="hero" />
            <ul className="hero__points">
              <li><strong>Ekte eksempler</strong>Hva folk faktisk bruker AI-agenter til</li>
              <li><strong>Forklart på norsk</strong>Uten unødvendig fagspråk</li>
              <li><strong>Klart til bruk</strong>Forslag og maler du kan kopiere</li>
            </ul>
          </div>
          <figure className="issue" aria-label="Eksempel på nyhetsbrevet">
            <figcaption>Dette fikk abonnentene sist</figcaption>
            <ol>
              {issue.map((u) => (
                <li key={u.id}>
                  <Link href={`/bruk/${u.id}`}>{u.title}</Link>
                  <span>{categoryName(u.category)}</span>
                </li>
              ))}
            </ol>
            <div className="issue__partner">
              <span className="tag">Annonseplass</span>
              <p>
                Én partner per brev, tydelig merket. <Link href="/sponsor" className="prose-link">Les mer</Link>
              </p>
            </div>
          </figure>
        </div>
      </section>

      {recipes.length > 0 && (
        <section className="container section" aria-label="Prøv et eksempel">
          <RecipeBrowser recipes={recipes} topics={recipeTopics} />
        </section>
      )}

      {trending.length > 0 && (
        <section id="eksempler" className="container section" aria-labelledby="trender">
          <div className="section__head">
            <h2 id="trender">Trender i dag</h2>
          </div>
          <TrendingGrid
            candidates={useCases.filter(hasPage)}
            fallbackIds={trending.map((u) => u.id)}
            listClassName="cards cards--two"
          />
        </section>
      )}

      <section className="container section" aria-labelledby="emner">
        <div className="section__head">
          <h2 id="emner">Bla i emnene</h2>
          <Link href="/agenter">Eller velg agent</Link>
        </div>
        <ul className="shelf">
          {topicCounts.map((c) => (
            <li key={c.slug}>
              <Link href={`/emner/${c.slug}`}>
                <strong>{c.name}</strong>
                <small>{c.description}</small>
                <span className="shelf__count">{c.n} eksempler</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="container section" aria-labelledby="siste">
        <div className="section__head">
          <h2 id="siste">Siste funn</h2>
          <Link href="/nytt">Se alle {useCases.length}</Link>
        </div>
        <ul className="cards">
          {latest.slice(0, 2).map((u) => (
            <li key={u.id} style={{ display: "grid" }}>
              <UseCaseCard item={u} />
            </li>
          ))}
          <li style={{ display: "grid" }}>
            <article className="card card--open">
              <p className="card__topic">
                <span className="tag">Annonseplass</span>
              </p>
              <h3>
                <Link href="/sponsor">Vis verktøyet ditt i et ekte eksempel</Link>
              </h3>
              <p className="card__desc">
                Samme format som eksemplene våre, alltid merket som annonse.
              </p>
            </article>
          </li>
          {latest.slice(2).map((u) => (
            <li key={u.id} style={{ display: "grid" }}>
              <UseCaseCard item={u} />
            </li>
          ))}
        </ul>
      </section>

      <section className="rule-band" aria-labelledby="regel">
        <div className="container rule-band__inner">
          <div>
            <h2 id="regel">Agenten skal alltid vente på ditt ja</h2>
            <p>
              Forslagene våre ber agenten vise deg hva den vil gjøre før noe sendes eller kjøpes. Det
              er derfor de er trygge å prøve.
            </p>
          </div>
          {warning && (
            <aside className="rule-band__story" aria-label="Til skrekk og advarsel">
              <h3>
                <Link href={`/bruk/${warning.id}`}>{warning.title}</Link>
              </h3>
              <p>{warning.description}</p>
            </aside>
          )}
        </div>
      </section>

      {tools.length > 0 && (
        <section className="container section" aria-labelledby="verktoy">
          <div className="tools__head">
            <h2 id="verktoy" className="section-title">Verktøy vi anbefaler</h2>
            <p>
              Valgt for norsk språkstøtte og hvor dataene lagres. Lenker som gir oss provisjon, merkes
              «Reklame». <Link href="/verktoy">Alle verktøy</Link>
            </p>
          </div>
          <ul className="cards">
            {tools.map((t) => {
              const isAffiliate = Boolean(t.affiliateUrl);
              return (
                <li key={t.slug} style={{ display: "grid" }}>
                  <article className="tool">
                    <h3>{t.name}</h3>
                    <p>{t.tagline}.</p>
                    <p className="tool__fact">{t.nordicFact}</p>
                    <p className="tool__link">
                      <a
                        className="btn btn--quiet"
                        href={t.affiliateUrl ?? t.officialUrl}
                        target="_blank"
                        rel={isAffiliate ? "sponsored noopener" : "noopener"}
                      >
                        Til {t.name}
                      </a>
                      {isAffiliate && <span className="tag">Reklame</span>}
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
            <span>10 ting nordmenn kan gjøre med AI i hverdagen</span>
          </div>
          <div className="ebook__text">
            <h2 id="ebok">Gratis e-bok: 10 ting du kan gjøre med AI i hverdagen</h2>
            <p>Ti hverdagslige oppgaver med ferdige forslag. Den kommer på e-post når du melder deg på.</p>
            <a className="btn btn--primary" href="#nyhetsbrev">
              Jeg vil ha e-boka
            </a>
          </div>
        </div>
      </section>

      <section className="container section" aria-labelledby="annonser">
        <div className="partner__head">
          <h2 id="annonser" className="section-title">Nå nordmenn som vil bruke AI</h2>
          <p>
            Tre plasser for partnere. Alle er tydelig merket som annonse og holdes adskilt fra
            eksemplene.
          </p>
        </div>
        <ul className="partner__list">
          <li><h3>Sponset eksempel</h3><p>Ett eksempel i listen, med ditt verktøy i bruk.</p></li>
          <li><h3>Partner i nyhetsbrevet</h3><p>Én merket plass i det ukentlige brevet.</p></li>
          <li><h3>Sponsorfelt</h3><p>Logo og en kort tekst nederst på alle sider.</p></li>
        </ul>
        <Link href="/sponsor" className="btn btn--quiet">
          Se formater og ta kontakt
        </Link>
      </section>
    </main>
  );
}
