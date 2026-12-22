import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Annonser hos Agentverden",
  description: "Nå folk som vil lære å bruke AI-agenter i hverdagen. Seks tydelig merkede annonseplasser.",
  alternates: { canonical: "/sponsor/" },
  robots: { index: false, follow: false },
};

// Samme adresse som /send-inn bruker. Priser og lesertall er ikke satt ennå,
// derfor står prisen som «på forespørsel».
const EMAIL = "kontakt@agentverden.no";
const SUBJECT = "Annonsering hos Agentverden";
const TEMPLATE = `Firma:

Verktøy eller tjeneste:

Hvilken plass er du interessert i?

Ønsket periode:

Kort om hva verktøyet gjør:`;
const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(SUBJECT)}&body=${encodeURIComponent(TEMPLATE)}`;

// Skisse av siden: rader nedover, der "X" er plassen som selges (h = høyde i px).
type Row = [kind: "row" | "X" | "cards", h: number];
const M: Row = ["row", 8], S: Row = ["row", 10], I: Row = ["row", 18], K: Row = ["row", 22], T: Row = ["row", 16], B: Row = ["row", 8];

const slots: {
  id: string;
  name: string;
  text: string;
  facts: [string, string][];
  sketch: Row[];
  preview?: boolean;
}[] = [
  {
    id: "sponset-eksempel",
    name: "Sponset eksempel",
    text: "Vi skriver et eksempel sammen med deg der verktøyet ditt løser en ekte oppgave. Det står blant de nyeste eksemplene på forsiden og får en egen side.",
    facts: [["Plassering", "Forsiden og egen side"], ["Format", "Som våre egne eksempler"], ["Merking", "«Annonse» over tittelen"]],
    sketch: [M, S, I, ["cards", 22], B],
    preview: true,
  },
  {
    id: "topp",
    name: "Toppbanner",
    text: "Det første besøkende ser på forsiden, rett under menyen og over søket.",
    facts: [["Plassering", "Øverst på forsiden"], ["Størrelse", "980 × 150 på PC, 320 × 100 på mobil"], ["Merking", "«Annonse» over banneret"]],
    sketch: [M, ["X", 12], S, I, K, B],
    preview: true,
  },
  {
    id: "midt",
    name: "Midtbanner",
    text: "Mellom «Trender i dag» og de nyeste eksemplene, der leserne blar for å finne neste idé.",
    facts: [["Plassering", "Midt på forsiden"], ["Størrelse", "980 × 120 på PC, 300 × 250 på mobil"], ["Merking", "«Annonse» over banneret"]],
    sketch: [M, S, I, T, ["X", 10], K, B],
    preview: true,
  },
  {
    id: "nyhetsbrev",
    name: "Partner i nyhetsbrevet",
    text: "Én plass i det ukentlige nyhetsbrevet, under ukens eksempler. Kort tekst, logo og én lenke.",
    facts: [["Plassering", "Nyhetsbrevet, én partner per utgave"], ["Innhold", "Tekst, logo og lenke"], ["Merking", "«Annonse» ved siden av"]],
    sketch: [["row", 10], ["row", 12], ["row", 12], ["X", 12], ["row", 12]],
  },
  {
    id: "partnere",
    name: "Samarbeidspartner",
    text: "Logoen din i raden med samarbeidspartnere nederst på forsiden, med lenke til nettsiden din.",
    facts: [["Plassering", "Nederst på forsiden"], ["Innhold", "Logo og lenke"], ["Merking", "Under «Samarbeidspartnere»"]],
    sketch: [M, S, I, K, ["X", 8], B],
    preview: true,
  },
  {
    id: "sponsorfelt",
    name: "Sponsorfelt",
    text: "Logo og én setning i feltet nederst i skjermbildet, på alle sider i en periode. Det enkleste formatet å starte med.",
    facts: [["Plassering", "Alle sider"], ["Innhold", "Logo og én setning"], ["Merking", "«Reklame» i feltet"]],
    sketch: [M, K, K, ["X", 7]],
    preview: true,
  },
];

function Sketch({ rows }: { rows: Row[] }) {
  return (
    <div className="sk" aria-hidden="true">
      {rows.map(([kind, h], i) =>
        kind === "cards" ? (
          <div key={i} className="sk__cards" style={{ height: h }}>
            <i />
            <i />
            <i className="x" />
            <i />
          </div>
        ) : (
          <div key={i} className={kind === "X" ? "sk__row x" : "sk__row"} style={{ height: h }} />
        ),
      )}
    </div>
  );
}

export default function SponsorPage() {
  return (
    <main className="container sp">
      <section className="sp-intro" aria-labelledby="sp-h1">
        <h1 id="sp-h1">Annonser hos Agentverden</h1>
        <p>
          Nå folk som vil lære å bruke AI-agenter i hverdagen. Alle betalte plasser er tydelig merket, og en
          plass vises bare når den er solgt.
        </p>
        <a className="btn btn--primary" href={mailto}>
          Ta kontakt
        </a>
      </section>

      <section className="home-section" aria-labelledby="plasser">
        <div className="home-section__head">
          <h2 id="plasser">Plassene vi tilbyr</h2>
          <Link href="/sponsor/plasser">Se dem på forsiden</Link>
        </div>
        <ul className="sp-slots">
          {slots.map((s) => (
            <li key={s.id} id={s.id} className="sp-slot">
              <Sketch rows={s.sketch} />
              <div>
                <h3>{s.name}</h3>
                <p>{s.text}</p>
                <dl>
                  {s.facts.map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                  <div>
                    <dt>Pris</dt>
                    <dd>På forespørsel</dd>
                  </div>
                </dl>
                {s.preview && (
                  <Link className="sp-slot__see" href={`/sponsor/plasser/#annonse-${s.id}`}>
                    Se plasseringen
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="home-section" aria-labelledby="trygt">
        <div className="home-section__head">
          <h2 id="trygt">Troverdig for leserne, og dermed for deg</h2>
        </div>
        <ul className="sp-rules-list">
          <li>
            <strong>Alltid merket.</strong> Hver betalt plass merkes «Annonse» eller «Reklame» rett ved innholdet.
          </li>
          <li>
            <strong>Adskilt fra redaksjonen.</strong> En avtale påvirker aldri hvilke eksempler vi publiserer eller
            anbefaler.
          </li>
          <li>
            <strong>Bare verktøy som virker.</strong> Vi prøver verktøyet selv først, og sier nei til det vi ikke
            ville brukt.
          </li>
        </ul>
      </section>

      <section className="sp-contact" aria-labelledby="kontakt">
        <h2 id="kontakt">Ta kontakt</h2>
        <p>
          Skriv til <a href={mailto}>{EMAIL}</a> og fortell kort om verktøyet og hvilken plass du vurderer. Vi
          svarer med priser og ledige uker. Ingen avtale er bindende før begge har sagt ja skriftlig.
        </p>
        <a className="btn btn--primary" href={mailto}>
          Skriv e-post
        </a>
      </section>

      <section className="home-section sp-faq" aria-labelledby="faq">
        <div className="home-section__head">
          <h2 id="faq">Spørsmål vi ofte får</h2>
        </div>
        <details>
          <summary>Hvor mange leser Agentverden?</summary>
          <p>Du får ferske tall for besøk og abonnenter når du tar kontakt. Vi oppgir dem ikke her før de er målt over tid.</p>
        </details>
        <details>
          <summary>Kan dere skrive om oss uten merking?</summary>
          <p>Nei. Alt som er betalt, blir merket. Det er både loven og grunnen til at leserne stoler på oss.</p>
        </details>
        <details>
          <summary>Bruker annonsene informasjonskapsler?</summary>
          <p>Nei. Vi viser annonsen som et bilde med lenke fra vår egen side, uten sporing av leserne.</p>
        </details>
        <details>
          <summary>Har dere provisjonsavtaler?</summary>
          <p>
            Noen verktøy på <Link href="/verktoy">verktøysiden</Link> kan få provisjonslenker. De merkes «Reklame»
            rett ved lenken. Se også <Link href="/ansvarsfraskrivelse">ansvarsfraskrivelsen</Link>.
          </p>
        </details>
      </section>
    </main>
  );
}
