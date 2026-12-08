import type { Metadata } from "next";
import NewsletterSignup from "@/components/NewsletterSignup";
import { loadEbok } from "@/lib/ebok";

export const metadata: Metadata = {
  title: "Gratis e-bok om AI i hverdagen",
  description:
    "10 ting nordmenn kan gjøre med AI i hverdagen. Gratis e-bok fra Agentverden, tilsendt på e-post.",
  alternates: { canonical: "/ebok/" },
};

// Innholdet i e-boken vises ikke på siden: den leveres bare via e-post.
// Tittelen hentes fra docs/ebok.md.
export default function EbokPage() {
  const { title } = loadEbok();

  return (
    <div className="container page">
      <main className="hero__inner" style={{ paddingBlock: 0 }}>
        <div className="hero__text">
          <h1 className="heading-stripe" style={{ fontSize: "clamp(2.25rem, 4vw + 0.5rem, 3.75rem)", maxWidth: "16ch" }}>
            {title}
          </h1>
          <p className="lead">
            En gratis e-bok med ti konkrete, hverdagslige oppgaver der AI kan
            hjelpe deg som privatperson i Norge, med ferdige forslag til hva du
            kan skrive. Legg inn e-postadressen din, så får du den tilsendt.
          </p>
          <NewsletterSignup variant="ebook" />
        </div>
        <div className="ebook__cover" aria-hidden="true" style={{ justifySelf: "center", width: "100%" }}>
          <span>Agentverden</span>
          <span>{title}</span>
        </div>
      </main>
    </div>
  );
}
