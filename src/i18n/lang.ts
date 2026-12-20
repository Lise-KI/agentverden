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
const EN_PREFIXES = ["/bruk/", "/emner", "/agenter", "/nytt", "/verktoy", "/om", "/rss.xml", "/ebok"];

export function hasEnglish(path: string): boolean {
  return path === "/" || EN_PREFIXES.some((p) => path.startsWith(p));
}

// hreflang-lenker til metadata: begge språk peker på hverandre.
export function languageAlternates(path: string) {
  const p = path.endsWith("/") || path.endsWith(".xml") ? path : `${path}/`;
  return {
    canonical: p,
    languages: {
      nb: p,
      en: localePath("en", p),
      "x-default": p,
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
