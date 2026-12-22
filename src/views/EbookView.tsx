import type { Metadata } from "next";
import Link from "next/link";
import NewsletterSignup from "@/components/NewsletterSignup";
import { loadEbok } from "@/lib/ebok";
import { canonicalFor, localePath, type Lang } from "@/i18n/lang";
import JsonLd from "@/components/JsonLd";
import { pageLd } from "@/lib/pageLd";

const T = {
  no: {
    metaTitle: "Gratis e-bok om AI i hverdagen",
    metaDesc:
      "10 ting nordmenn kan gjøre med AI i hverdagen. Gratis e-bok fra Agentverden, tilsendt på e-post.",
    lead:
      "En gratis e-bok med ti konkrete, hverdagslige oppgaver der AI kan hjelpe deg som privatperson i Norge, med ferdige forslag til hva du kan skrive. Legg inn e-postadressen din, så får du den tilsendt.",
    thanks: {
      title: "Takk for påmeldingen",
      desc: "Sjekk innboksen din for e-boken fra Agentverden.",
      kicker: "Påmeldingen er bekreftet",
      h1: "Takk! Sjekk innboksen din",
      body: "Du er nå med på nyhetsbrevet fra Agentverden. Vi har sendt deg en e-post med lenke til e-boken «10 ting nordmenn kan gjøre med AI i hverdagen».",
      missing: "Har du ikke fått e-posten?",
      tips: [
        "Vent et par minutter og sjekk innboksen på nytt.",
        "Se i søppelpost (spam), og i fanen Kampanjer hvis du bruker Gmail.",
        "Fant du den i søppelposten? Merk den som «ikke søppel», så får du fremtidige e-poster i innboksen.",
      ],
      unsub: "Du kan melde deg av nyhetsbrevet når som helst via lenken nederst i hver e-post. Les mer i",
      privacy: "personvernerklæringen",
      back: "← Til forsiden",
    },
  },
  en: {
    metaTitle: "Free e-book about AI in everyday life",
    metaDesc:
      "10 everyday things you can do with AI. A free e-book from Agentverden, sent to you by email.",
    lead:
      "A free e-book with ten practical, everyday tasks where AI can help you, each with a ready-made prompt you can copy. Enter your email address and we will send it to you.",
    thanks: {
      title: "Thanks for signing up",
      desc: "Check your inbox for the e-book from Agentverden.",
      kicker: "Sign-up confirmed",
      h1: "Thanks! Check your inbox",
      body: "You are now on the Agentverden newsletter. We have sent you an email with a link to the e-book “10 everyday things you can do with AI”.",
      missing: "No email yet?",
      tips: [
        "Wait a couple of minutes and check your inbox again.",
        "Look in your spam folder, and in the Promotions tab if you use Gmail.",
        "Found it in spam? Mark it as “not spam” so future emails reach your inbox.",
      ],
      unsub: "You can unsubscribe from the newsletter at any time with the link at the bottom of every email. Read more in our",
      privacy: "privacy policy (in Norwegian)",
      back: "← Back to the front page",
    },
  },
};

export function ebookMetadata(lang: Lang): Metadata {
  const t = T[lang];
  return { title: t.metaTitle, description: t.metaDesc, alternates: canonicalFor(lang, "/ebok/") };
}

// Innholdet i e-boken vises ikke på siden: den leveres bare via e-post.
// Tittelen hentes fra docs/ebok.md (norsk) eller docs/ebook.en.md (engelsk).
export function EbookView({ lang }: { lang: Lang }) {
  const { title } = loadEbok(lang);
  return (
    <div className="container page">
      <main className="hero__inner" style={{ paddingBlock: 0 }}>
        <JsonLd data={pageLd({ lang, path: "/ebok/", name: T[lang].metaTitle, description: T[lang].metaDesc })} />
        <div className="hero__text">
          <h1 className="heading-stripe" style={{ fontSize: "clamp(2.25rem, 4vw + 0.5rem, 3.75rem)", maxWidth: "16ch" }}>
            {title}
          </h1>
          <p className="lead">{T[lang].lead}</p>
          <NewsletterSignup variant="ebook" lang={lang} />
        </div>
        <div className="ebook__cover" aria-hidden="true" style={{ justifySelf: "center", width: "100%" }}>
          <span>Agentverden</span>
          <span>{title}</span>
        </div>
      </main>
    </div>
  );
}

// Takkeside etter at abonnenten har trykket på bekreftelseslenken i e-posten
// (dobbel bekreftelse i Brevo). Ikke lenket fra siden, ikke i sitemap.
export function thanksMetadata(lang: Lang): Metadata {
  const t = T[lang].thanks;
  return { title: t.title, description: t.desc, robots: { index: false, follow: false } };
}

export function ThanksView({ lang }: { lang: Lang }) {
  const t = T[lang].thanks;
  return (
    <div className="container page">
      <main className="max-w-2xl text-neutral-700">
        <p className="text-sm font-bold text-brand mb-3">{t.kicker}</p>
        <h1 className="heading-stripe text-4xl sm:text-5xl mb-6 text-neutral-900">{t.h1}</h1>
        <p className="mb-4">{t.body}</p>
        <div className="glass rounded-xl p-4 mb-6">
          <p className="font-semibold text-neutral-900 mb-1">{t.missing}</p>
          <ul className="list-disc pl-5 text-sm space-y-1">
            {t.tips.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
        <p className="text-sm text-neutral-500 mt-6">
          {t.unsub}{" "}
          <Link href="/personvern" className="underline text-brand hover:text-brand-dark">
            {t.privacy}
          </Link>
          .
        </p>
        <p className="mt-8">
          <Link href={localePath(lang, "/")} className="text-brand hover:text-brand-dark font-medium">
            {t.back}
          </Link>
        </p>
      </main>
    </div>
  );
}
