import type { Metadata } from "next";
import { toolRecommendations } from "@/data/toolRecommendations";

export const metadata: Metadata = {
  title: "Verktøy vi anbefaler",
  description:
    "AI- og automasjonsverktøy vi selv bruker eller har vurdert, rangert etter relevans for norske/nordiske brukere.",
  alternates: { canonical: "/verktoy/" },
};

export default function VerktoyPage() {
  return (
    <div className="container page">
      <main>
        <header className="page-head">
          <h1>Verktøy vi anbefaler</h1>
          <p>
            Vi har rangert ti internasjonale AI- og automasjonsselskaper etter hvor
            relevante de er for norske og nordiske brukere, basert på norsk
            språkstøtte og hvor dataene faktisk lagres. Disse fem skiller seg
            klart ut.
          </p>
        </header>

        <p role="note" className="notice" style={{ marginBottom: "var(--space-xl)", maxWidth: "48rem" }}>
          <strong>Reklame og annonse:</strong> Denne siden omtaler verktøy vi kan ha
          eller får en provisjonsavtale med. Der en lenke under er en aktiv
          affiliate-lenke, er den tydelig merket «Reklame». Du betaler ikke mer
          selv om vi tjener provisjon.
        </p>

        <ul className="cards">
          {toolRecommendations.map((t) => {
            const isAffiliate = Boolean(t.affiliateUrl);
            const href = t.affiliateUrl ?? t.officialUrl;
            return (
              <li key={t.slug} style={{ display: "grid" }}>
                <article className="tool">
                  <h2 className="heading-stripe" style={{ fontSize: "var(--text-xl)" }}>{t.name}</h2>
                  <p className="tool__fact">{t.tagline}</p>
                  <p>{t.description}</p>
                  <p className="tool__fact">Nordisk relevans: {t.nordicFact}</p>
                  <p className="tool__link">
                    <a
                      href={href}
                      target="_blank"
                      rel={isAffiliate ? "sponsored noopener" : "noopener"}
                      className="btn btn--quiet"
                    >
                      {isAffiliate ? `Prøv ${t.name}` : "Besøk nettsiden"}
                    </a>
                    {isAffiliate && <span className="tag">Reklame</span>}
                  </p>
                </article>
              </li>
            );
          })}
        </ul>

        <p className="article__source" style={{ marginTop: "var(--space-xl)" }}>
          Kilder og detaljert begrunnelse per verktøy i vår{" "}
          <a href="/ansvarsfraskrivelse" className="prose-link">
            ansvarsfraskrivelse
          </a>
          . Sist oppdatert: oktober 2026.
        </p>
      </main>
    </div>
  );
}
