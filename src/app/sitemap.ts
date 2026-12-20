import type { MetadataRoute } from "next";
import { agents } from "@/data/agents";
import { categories } from "@/data/categories";
import { articles } from "@/data/articles";
import { useCases } from "@/data/useCases";
import { BASE_URL, hasEnglish, localePath } from "@/i18n/lang";

export const dynamic = "force-static";

// Hver side som finnes på begge språk, står med begge adresser og
// hreflang-par, så Google kobler den norske og den engelske versjonen.
function entry(path: string): MetadataRoute.Sitemap {
  const no = `${BASE_URL}${path}`;
  if (!hasEnglish(path)) return [{ url: no, lastModified: new Date() }];
  const en = `${BASE_URL}${localePath("en", path)}`;
  const alternates = { languages: { nb: no, en, "x-default": no } };
  return [
    { url: no, lastModified: new Date(), alternates },
    { url: en, lastModified: new Date(), alternates },
  ];
}

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/agenter/",
    "/emner/",
    "/nytt/",
    "/om/",
    "/verktoy/",
    "/send-inn/",
    "/personvern/",
    "/ansvarsfraskrivelse/",
    "/ebok/",
    ...agents.map((a) => `/agenter/${a.slug}/`),
    ...categories.map((c) => `/emner/${c.slug}/`),
    ...useCases.filter((u) => articles[u.id]).map((u) => `/bruk/${u.id}/`),
  ];
  return paths.flatMap(entry);
}
