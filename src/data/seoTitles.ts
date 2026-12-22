// Kortere titler til søkeresultater for eksempler der den vanlige
// overskriften blir for lang (Google viser rundt 60 tegn). Overskriften
// på selve siden er uendret. Viktigste ord først.
import type { Lang } from "@/i18n/lang";

export const seoTitles: Record<string, Partial<Record<Lang, string>>> = {
  "epostrydding-med-openclaw": {
    no: "Rydd innboksen med en AI-agent: en uke med OpenClaw",
    en: "OpenClaw test: an AI agent cleans a 2,000-email inbox",
  },
  "ai-agent-gift-shopping-25-budget": {
    no: "Agentisk handel: AI-agenten som skulle kjøpe en gave",
    en: "Agentic commerce test: an AI agent buys a $25 gift",
  },
  "sett-opp-nattlig-github-sikkerhetskopiering": {
    no: "Nattlig GitHub-backup med AI-agenten Hermes",
  },
  "finn-gyldige-kuponger-automatisk": {
    no: "Finn gyldige rabattkuponger med en AI-agent",
  },
  "chatgpt-hverdagsbruk": {
    no: "Hva folk bruker ChatGPT til: råd, informasjon og skriving",
    en: "ChatGPT use cases: what people actually use it for",
  },
  "cowork-hva-folk-bruker": {
    no: "Slik bruker folk Claude Cowork: mest rutinearbeid",
  },
  "gemini-agent-hverdag": {
    no: "Gemini som agent: e-post, morgenbrief og bordbestilling",
    en: "Gemini as an agent: email, morning summaries and bookings",
  },
  "gemini-husarbeid": {
    no: "Gemini i huset: kjøleskap, bilder, kvitteringer og kjøp",
    en: "Gemini at home: fridge, photos, receipts and shopping",
  },
  "grok-bot-booking": {
    no: "Grok Bot: bestill kaffe eller book middag med en agent",
    en: "Grok Bot: order coffee or book dinner with an agent",
  },
  "kategorisering-av-bankutskrifter-for-skatteforberedelse": {
    no: "Sorter bankutskrifter til skattemeldingen med AI",
  },
  "meta-ai-dagsbrief": {
    no: "Meta AI: e-post, kalender og presentasjoner i ett",
    en: "Meta AI: email, calendar and presentations in one place",
  },
  "n8n-epost-godkjenning": {
    no: "n8n: svar på e-post med AI, godkjenn hvert svar på Telegram",
    en: "n8n: AI email replies you approve on Telegram first",
  },
  "n8n-personlig-assistent": {
    no: "Personlig assistent på Telegram med tale: e-post og kalender",
    en: "Personal Telegram assistant with voice: email and calendar",
  },
  "openclaw-hverdag": {
    no: "OpenClaw i hverdagen: oppsummering, research og påminnelser",
    en: "OpenClaw use cases: summaries, research and reminders",
  },
  "personlig-helse-og-trening-agent-med-openclaw": {
    no: "Følg vekt, trening og restitusjon med en personlig agent",
  },
  "restaurant-drift-med-claude-code": {
    no: "Driftsplattform for en restaurant laget med Claude Code",
    en: "Restaurant operations platform built with Claude Code",
  },
};

export function seoTitle(id: string, lang: Lang): string | undefined {
  return seoTitles[id]?.[lang];
}
