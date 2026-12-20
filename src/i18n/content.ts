// Henter tekst på riktig språk fra datafilene. Norsk er alltid grunnlaget;
// engelske felt ligger ved siden av (`en` i useCases.ts, articlesEn).
import { agents } from "@/data/agents";
import { articles, type Article } from "@/data/articles";
import { articlesEn } from "@/data/articles.en";
import { categories } from "@/data/categories";
import type { ToolRecommendation } from "@/data/toolRecommendations";
import type { UseCase, UseCaseText } from "@/data/useCases";
import { localizeSourceDate, type Lang } from "@/i18n/lang";

export function ucText(u: UseCase, lang: Lang): UseCaseText {
  if (lang === "en" && u.en) return u.en;
  return {
    title: u.title,
    description: u.description,
    whatTheyDid: u.whatTheyDid,
    howItWent: u.howItWent,
    worthKnowing: u.worthKnowing,
    promptTemplate: u.promptTemplate,
    accounts: u.accounts,
  };
}

export function ucSource(u: UseCase, lang: Lang): string {
  const date = localizeSourceDate(u.sourceDate, lang);
  return date ? `${u.source}, ${date}` : u.source;
}

export function sourceDate(u: UseCase, lang: Lang): string | undefined {
  return localizeSourceDate(u.sourceDate, lang);
}

export function categoryName(slug: string, lang: Lang): string {
  const c = categories.find((x) => x.slug === slug);
  if (!c) return slug;
  return lang === "en" ? c.en.name : c.name;
}

export function categoryText(slug: string, lang: Lang) {
  const c = categories.find((x) => x.slug === slug);
  if (!c) return null;
  return lang === "en" ? { slug, ...c.en } : { slug, name: c.name, description: c.description };
}

export function agentName(slug: string, lang: Lang): string {
  const a = agents.find((x) => x.slug === slug);
  if (!a) return slug;
  return lang === "en" ? (a.nameEn ?? a.name) : a.name;
}

export function articleFor(id: string, lang: Lang): Article | undefined {
  return lang === "en" ? articlesEn[id] : articles[id];
}

export function toolText(t: ToolRecommendation, lang: Lang) {
  return lang === "en"
    ? t.en
    : { tagline: t.tagline, description: t.description, nordicFact: t.nordicFact };
}
