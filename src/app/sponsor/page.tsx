import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Annonser hos Agentverden",
  description: "Nå nordmenn som vil bruke AI i hverdagen. Tre tydelig merkede annonseformater.",
  alternates: { canonical: "/sponsor/" },
  robots: { index: false, follow: false },
};

// Samme adresse som /send-inn bruker. Priser og lesertall er ikke satt ennå,
// derfor står de som «kommer» og sendes på forespørsel.
const EMAIL = "kontakt@agentverden.no";
const SUBJECT = "Annonsering hos Agentverden";
const TEMPLATE = `Firma:

Verktøy eller tjeneste:

Hvilket format er du interessert i? (sponset eksempel, nyhetsbrevet, sponsorfelt)

Ønsket periode:

Kort om hva verktøyet gjør:`;
const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(SUBJECT)}&body=${encodeURIComponent(TEMPLATE)}`;

const formats = [
  {
    name: "Sponset eksempel",
    text: "Vi skriver et eksempel sammen med deg, der verktøyet ditt gjør jobben. Det står i listen på forsiden og får en egen side.",
    where: "Forsiden og egen side",
    label: "«Annonse» over tittelen",
  },
  {
    name: "Partner i nyhetsbrevet",
    text: "Én plass i det ukentlige brevet, under ukens eksempler. Kort tekst, logo og én lenke.",
    where: "Nyhetsbrevet",
    label: "«Annonse» ved siden av",
    main: true,
  },
  {
    name: "Sponsorfelt",
    text: "Logo og en setning i feltet nederst på alle sider i en periode. Det enkleste formatet å starte med.",
    where: "Alle sider",
    label: "«Reklame» i feltet",
  },
];

export default function SponsorPage() {
  return (
    <main>
      <section className="hero">
        <div className="container sp-hero">
          <div className="hero__text">
            <h1>Vis verktøyet ditt i bruk</h1>
            <p className="lead">Leserne kopierer forslagene og prøver dem samme dag.</p>
            <a className="btn btn--primary" href={mailto}>
              Ta kontakt
            </a>
          </div>
          <figure className="sp-sample" aria-label="Slik ser et sponset eksempel ut">
            <figcaption>
              <span className="tag">Annonse</span> Sponset eksempel fra <mark>[ditt firma]</mark>
            </figcaption>
            <p className="sp-sample__title">
              <mark>[Oppgaven verktøyet ditt løser]</mark>
            </p>
            <p className="recipe__prompt">
              Bruk <mark>[ditt verktøy]</mark> til å <mark>[gjøre noe konkret]</mark>. Vis meg
              resultatet før noe sendes, og vent på min godkjenning.
            </p>
            <p className="hero__proof">Samme format som våre egne eksempler, med den samme trygge siste setningen.</p>
          </figure>
        </div>
      </section>

      <section className="container section" aria-labelledby="formater">
        <div className="section__head">
          <h2 id="formater">Tre formater</h2>
        </div>
        <ul className="cards">
          {formats.map((f) => (
            <li key={f.name} style={{ display: "grid" }}>
              <article className={f.main ? "sp-format sp-format--main" : "sp-format"}>
                <h3>{f.name}</h3>
                <p>{f.text}</p>
                <dl>
                  <div><dt>Plassering</dt><dd>{f.where}</dd></div>
                  <div><dt>Merking</dt><dd>{f.label}</dd></div>
                  <div><dt>Pris</dt><dd>Kommer</dd></div>
                </dl>
              </article>
            </li>
          ))}
        </ul>
      </section>

      <section className="sp-rules" aria-labelledby="prinsipper">
        <div className="container sp-rules__inner">
          <h2 id="prinsipper">Slik holder vi leserne trygge, og deg troverdig</h2>
          <ul>
            <li>
              <h3>Alltid merket</h3>
              <p>Hver betalt plass merkes skriftlig rett ved innholdet, slik Medietilsynet ber om.</p>
            </li>
            <li>
              <h3>Adskilt fra redaksjonen</h3>
              <p>En avtale påvirker aldri hvilke eksempler vi publiserer eller anbefaler.</p>
            </li>
            <li>
              <h3>Bare verktøy som virker</h3>
              <p>Vi prøver verktøyet selv først, og sier nei til det vi ikke ville brukt.</p>
            </li>
          </ul>
        </div>
      </section>

      <section className="container section" aria-labelledby="steg">
        <div className="section__head">
          <h2 id="steg">Fra første e-post til publisert</h2>
        </div>
        <ol className="steps">
          <li><h3>Du tar kontakt</h3><p>Fortell kort om verktøyet og hvilket format du vurderer.</p></li>
          <li><h3>Vi prøver det</h3><p>Vi tester verktøyet og foreslår en oppgave det løser godt.</p></li>
          <li><h3>Du godkjenner</h3><p>Du ser teksten før publisering, og vi avtaler periode.</p></li>
        </ol>
      </section>

      <section className="container section" aria-labelledby="kontakt">
        <div className="signup-box tools__head" style={{ marginBottom: 0 }}>
          <div>
            <h2 id="kontakt" className="section-title">Ta kontakt</h2>
          </div>
          <div style={{ display: "grid", gap: "var(--space-md)", justifyItems: "start" }}>
            <p>
              Skriv til <a className="prose-link" href={mailto}>{EMAIL}</a>. Vi svarer med priser og
              ledige uker. Ingen avtale er bindende før begge har sagt ja skriftlig.
            </p>
            <a className="btn btn--primary" href={mailto}>
              Skriv e-post
            </a>
          </div>
        </div>
      </section>

      <section className="container section faq" aria-labelledby="faq">
        <div className="section__head">
          <h2 id="faq">Spørsmål vi ofte får</h2>
        </div>
        <div style={{ maxWidth: "52rem" }}>
          <details>
            <summary>Hvor mange leser Agentverden?</summary>
            <p>Du får ferske tall for besøk og abonnenter når du tar kontakt. Vi oppgir dem ikke her før de er målt over tid.</p>
          </details>
          <details>
            <summary>Kan dere skrive positivt om oss uten merking?</summary>
            <p>Nei. Alt som er betalt, blir merket. Det er både loven og grunnen til at leserne stoler på oss.</p>
          </details>
          <details>
            <summary>Har dere provisjonsavtaler?</summary>
            <p>
              Noen verktøy på <Link href="/verktoy" className="prose-link">verktøysiden</Link> kan få
              provisjonslenker. De merkes «Reklame» rett ved lenken. Se også{" "}
              <Link href="/ansvarsfraskrivelse" className="prose-link">ansvarsfraskrivelsen</Link>.
            </p>
          </details>
        </div>
      </section>
    </main>
  );
}
