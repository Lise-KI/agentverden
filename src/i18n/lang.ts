// Språk på Agentverden. Norsk er hovedspråket og ligger i roten (/),
// engelsk ligger under /en/. Begge versjoner bygges statisk.
export type Lang = "no" | "en";

export const LANGS: Lang[] = ["no", "en"];

export const BASE_URL = "https://agentverden.no";

// Sti på riktig språk. `path` er alltid den norske stien, med eller uten
// skråstrek til slutt: "/bruk/x" blir "/en/bruk/x" på engelsk.
export function localePath(lang: Lang, path: string): string {
  if (lang === "no") return path;
  return path === "/" ? "/en/" : `/en${path}`;
}

// Norsk sti fra en hvilken som helst sti (fjerner /en-prefikset).
export function basePath(pathname: string): string {
  if (pathname === "/en" || pathname === "/en/") return "/";
  return pathname.startsWith("/en/") ? pathname.slice(3) : pathname;
}

// Sider som finnes på engelsk. Resten (juridiske sider, innsending og
// sponsor) er bare på norsk inntil eieren har lest gjennom en engelsk versjon.
const EN_PREFIXES = ["/bruk/", "/emner", "/guider", "/agenter", "/nytt", "/verktoy", "/om", "/rss.xml", "/ebok"];

export function hasEnglish(path: string): boolean {
  return path === "/" || EN_PREFIXES.some((p) => path.startsWith(p));
}

// Delingsbilde for lenker i sosiale medier (1200 x 630).
export const OG_IMAGE = {
  url: `${BASE_URL}/opengraph-image.png`,
  width: 1200,
  height: 630,
  alt: "Agentverden: lær å bruke AI-agenter i hverdagen",
};

// Beskrivelse til søkeresultater: Google viser rundt 155 tegn, så lengre
// tekst kuttes ved et ordskille i stedet for midt i et ord.
export function metaDescription(text: string, max = 158): string {
  const s = text.replace(/\s+/g, " ").trim();
  if (s.length <= max) return s;
  const cut = s.slice(0, max - 1);
  const at = cut.lastIndexOf(" ");
  return `${(at > 80 ? cut.slice(0, at) : cut).replace(/[\s,.;:–-]+$/, "")}…`;
}

// Sidetittel til søkeresultater. Google viser rundt 60 tegn, så
// « · Agentverden» legges bare på når det er plass til det.
const SUFFIX = " · Agentverden";
export function pageTitle(title: string): string | { absolute: string } {
  return title.length + SUFFIX.length <= 60 ? title : { absolute: title };
}

// hreflang-lenker til metadata: begge språk peker på hverandre.
export function languageAlternates(path: string) {
  const p = path.endsWith("/") || path.endsWith(".xml") ? path : `${path}/`;
  return {
    canonical: p,
    languages: {
      nb: p,
      en: localePath("en", p),
      // Besøkende som verken leser norsk eller har engelsk som eget språk,
      // får den engelske versjonen.
      "x-default": localePath("en", p),
    },
  };
}

export function canonicalFor(lang: Lang, path: string) {
  const p = path.endsWith("/") ? path : `${path}/`;
  return { ...languageAlternates(p), canonical: localePath(lang, p) };
}

export const htmlLang: Record<Lang, string> = { no: "no", en: "en" };
export const schemaLang: Record<Lang, string> = { no: "nb-NO", en: "en" };
export const ogLocale: Record<Lang, string> = { no: "nb_NO", en: "en_US" };

const MONTHS_NO = [
  "januar", "februar", "mars", "april", "mai", "juni",
  "juli", "august", "september", "oktober", "november", "desember",
];
const MONTHS_EN = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

// «juni 2026» blir «June 2026». Ukjent format returneres uendret.
export function localizeSourceDate(date: string | undefined, lang: Lang): string | undefined {
  if (!date || lang === "no") return date;
  return date.replace(/\b([a-zæøå]+)\b/gi, (word) => {
    const i = MONTHS_NO.indexOf(word.toLowerCase());
    return i >= 0 ? MONTHS_EN[i] : word;
  });
}
