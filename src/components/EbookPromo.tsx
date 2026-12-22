import Image from "next/image";
import Link from "next/link";
import NewsletterSignup from "@/components/NewsletterSignup";
import { localePath, type Lang } from "@/i18n/lang";

const T = {
  no: {
    heading: "Få e-boka gratis, og fem nye eksempler hver uke",
    text: "Ti hverdagsoppgaver med ferdige forslag du kan kopiere. E-boka kommer på e-post når du har bekreftet påmeldingen.",
    link: "Se hva som står i e-boka",
    cta: "Jeg vil ha e-boka",
    cover: "/bilder/ebok-1.jpg",
    page: "/bilder/ebok-3.jpg",
    coverAlt: "Forsiden av e-boka «10 ting nordmenn kan gjøre med AI i hverdagen»",
    pageAlt: "En side fra e-boka med tips om fradrag i skattemeldingen og et ferdig forslag",
  },
  en: {
    heading: "Get the e-book for free, and five new examples every week",
    text: "Ten everyday tasks with ready-made prompts you can copy. The e-book arrives by email once you confirm your sign-up.",
    link: "See what is in the e-book",
    cta: "I want the e-book",
    cover: "/bilder/ebook-1.jpg",
    page: "/bilder/ebook-3.jpg",
    coverAlt: "The cover of the e-book “10 everyday things you can do with AI”",
    pageAlt: "A page from the e-book with tips and a ready-made prompt",
  },
};

// E-bokfeltet på forsiden: bilder av e-boka og påmeldingen til nyhetsbrevet.
// signup=false (engelsk skjema mangler) gir en lenke til e-boksiden i stedet.
export default function EbookPromo({ lang, signup }: { lang: Lang; signup: boolean }) {
  const t = T[lang];
  const ebook = localePath(lang, "/ebok/");
  return (
    <section className="promo" aria-labelledby="promo-heading">
      <Link href={ebook} className="promo__pages">
        <Image className="promo__page" src={t.page} alt={t.pageAlt} width={900} height={1273} unoptimized />
        <Image className="promo__cover" src={t.cover} alt={t.coverAlt} width={900} height={1273} unoptimized />
      </Link>
      <div>
        <h2 id="promo-heading">{t.heading}</h2>
        <p className="promo__text">
          {t.text} <Link href={ebook}>{t.link}</Link>
        </p>
        {signup ? (
          <NewsletterSignup variant="promo" lang={lang} />
        ) : (
          <Link href={ebook} className="btn btn--primary">
            {t.cta}
          </Link>
        )}
      </div>
    </section>
  );
}
