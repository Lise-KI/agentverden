#!/usr/bin/env node
// Byggekontroll: alle saker med egen side må ha engelsk tekst, og alle
// artikler i articles.ts må ha en engelsk motpart i articles.en.ts.
// Kjøres før `next build` (se "prebuild" i package.json). Stopper bygget
// hvis noe mangler, så ingen side går ut bare halvferdig på engelsk.
import { readFileSync } from "node:fs";

const src = (p) => readFileSync(new URL(`../src/data/${p}`, import.meta.url), "utf8");
const useCases = src("useCases.ts");
const articles = src("articles.ts");
const articlesEn = src("articles.en.ts");

// Del useCases.ts opp i oppføringer på "id"-feltet.
const ids = [...useCases.matchAll(/^\s{4}"id": "([^"]+)"/gm)].map((m) => m[1]);
const chunks = useCases.split(/^\s{2}\{\s*$/m).slice(1);
const articleKeys = new Set([...articles.matchAll(/^\s{2}"([^"]+)": \{/gm)].map((m) => m[1]));
const articleEnKeys = new Set([...articlesEn.matchAll(/^\s{2}"([^"]+)": \{/gm)].map((m) => m[1]));

const problems = [];
for (const chunk of chunks) {
  const id = chunk.match(/"id": "([^"]+)"/)?.[1];
  if (!id) continue;
  const hasPage = articleKeys.has(id) || /"whatTheyDid": "[^"]/.test(chunk);
  if (!hasPage) continue;
  if (!/"en": \{/.test(chunk)) {
    problems.push(`${id}: mangler "en" (engelsk tittel og tekst)`);
    continue;
  }
  const en = chunk.slice(chunk.indexOf('"en": {'));
  for (const field of ["title", "description"]) {
    if (!new RegExp(`"${field}": "[^"]`).test(en)) problems.push(`${id}: "en" mangler ${field}`);
  }
  for (const field of ["whatTheyDid", "howItWent", "worthKnowing", "promptTemplate"]) {
    const no = chunk.slice(0, chunk.indexOf('"en": {'));
    // Bare felt som faktisk har norsk tekst (tomme "" teller ikke).
    if (new RegExp(`"${field}": "[^"]`).test(no) && !new RegExp(`"${field}": "[^"]`).test(en)) {
      problems.push(`${id}: "en" mangler ${field}`);
    }
  }
}
for (const key of articleKeys) {
  if (!articleEnKeys.has(key)) problems.push(`${key}: artikkelen mangler i articles.en.ts`);
}

if (problems.length) {
  console.error(`Engelsk versjon mangler (${problems.length}):\n- ${problems.join("\n- ")}`);
  process.exit(1);
}
console.log(`Engelsk-kontroll OK: ${ids.length} saker, ${articleKeys.size} artikler.`);
