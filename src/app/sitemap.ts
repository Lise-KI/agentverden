import type { MetadataRoute } from "next";
import { agents } from "@/data/agents";
import { categories } from "@/data/categories";
import { articles } from "@/data/articles";
import { guides } from "@/data/guides";
import { useCases } from "@/data/useCases";
import { BASE_URL, hasEnglish, localePath } from "@/i18n/lang";

export const dynamic = "force-static";

// Ekte «sist endret»-dato: datoen den nyeste saken på siden ble lagt til.
// Samme dato for alt ved hver bygging lærer Google å overse feltet.
const newest = (items: { dateAdded?: string }[]) =>
  items.reduce<string | undefined>((max, u) => (u.dateAdded && (!max || u.dateAdded > max) ? u.dateAdded : max), undefined);

// Hver side som finnes på begge språk, står med begge adresser og
// hreflang-par, så Google kobler den norske og den engelske versjonen.
function entry(path: string, date?: string): MetadataRoute.Sitemap {
  const no = `${BASE_URL}${path}`;
  const lastModified = date ? new Date(`${date}T00:00:00Z`) : undefined;
  const base = lastModified ? { lastModified } : {};
  if (!hasEnglish(path)) return [{ url: no, ...base }];
  const en = `${BASE_URL}${localePath("en", path)}`;
  const alternates = { languages: { nb: no, en, "x-default": en } };
  return [
    { url: no, ...base, alternates },
    { url: en, ...base, alternates },
  ];
}

export default function sitemap(): MetadataRoute.Sitemap {
  const all = newest(useCases);
  const pages: [string, string | undefined][] = [
    ["/", all],
    ["/agenter/", all],
    ["/emner/", all],
    ["/nytt/", all],
    ["/om/", undefined],
    ["/verktoy/", undefined],
    ["/send-inn/", undefined],
    ["/personvern/", undefined],
    ["/ansvarsfraskrivelse/", undefined],
    ["/ebok/", undefined],
    ["/guider/", newest(guides.map((g) => ({ dateAdded: g.updated })))],
    ...guides.map((g): [string, string | undefined] => [`/guider/${g.slug}/`, g.updated]),
    ...agents.map((a): [string, string | undefined] => [
      `/agenter/${a.slug}/`,
      newest(useCases.filter((u) => u.agents.includes(a.slug))),
    ]),
    ...categories.map((c): [string, string | undefined] => [
      `/emner/${c.slug}/`,
      newest(useCases.filter((u) => u.category === c.slug)),
    ]),
    ...useCases
      .filter((u) => articles[u.id])
      .map((u): [string, string | undefined] => [`/bruk/${u.id}/`, u.dateAdded]),
  ];
  return pages.flatMap(([path, date]) => entry(path, date));
}
