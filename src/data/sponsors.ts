// Annonseplasser på Agentverden.
//
// Regel: en plass som ikke er solgt, viser ingenting. Plassene under er tomme
// til noen kjøper. Når en avtale er på plass, legges annonsen inn her, og
// bildene legges i public/annonser/ (ingen bilder eller skript fra andre
// tjenester, ingen informasjonskapsler og ingen sporing).
//
// Alle solgte plasser merkes «Annonse» (engelsk «Ad») eller «Reklame»,
// og lenkene får rel="sponsored".
//
// Forhåndsvisning av alle plassene: /sponsor/plasser/ (skjult for Google).

// Bannere øverst og midt på forsiden.
// Eksempel: { firm: "Firma AS", href: "https://firma.no", image: "/annonser/topp.jpg",
//             imageMobile: "/annonser/topp-mobil.jpg", alt: "Kort beskrivelse av banneret" }
export type BannerAd = {
  firm: string;
  href: string;
  image: string;
  imageMobile?: string;
  alt: string;
};

// Sponset eksempel blant «Nyeste eksempler» på forsiden.
export type SponsoredExample = {
  firm: string;
  href: string;
  topic: string;
  title: string;
  text: string;
  tool: string;
};

// Logo i raden «Samarbeidspartnere» nederst på forsiden.
export type PartnerAd = {
  firm: string;
  href: string;
  logo: string;
};

// Feltet nederst i skjermbildet på alle sider.
export type SponsorBarAd = {
  firm: string;
  href: string;
  line: string;
  logo?: string;
};

export const ads: {
  topp: BannerAd | null;
  midt: BannerAd | null;
  sponsetEksempel: SponsoredExample | null;
  partnere: PartnerAd[];
  sponsorfelt: SponsorBarAd | null;
} = {
  topp: null,
  midt: null,
  sponsetEksempel: null,
  partnere: [],
  sponsorfelt: null,
};

// Tekster til merkingen og forhåndsvisningen.
export const AD_LABEL = {
  no: { ad: "Annonse", adFrom: "Annonse fra", bar: "Reklame", partners: "Samarbeidspartnere", slot: "Annonseplass", desktop: "på PC", mobile: "på mobil" },
  en: { ad: "Ad", adFrom: "Ad from", bar: "Ad", partners: "Partners", slot: "Ad space", desktop: "on desktop", mobile: "on mobile" },
};

// Størrelser som vises i forhåndsvisningen og på sponsorsiden.
export const BANNER_SIZE = {
  topp: { desktop: "980 × 150", mobile: "320 × 100" },
  midt: { desktop: "980 × 120", mobile: "300 × 250" },
};
