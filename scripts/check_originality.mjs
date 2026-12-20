#!/usr/bin/env node
// Sjekker alle engelske tekster i useCases.ts mot kildesiden (sourceUrl).
// Skriver ut saker som ligger for nær kilden, og saker der kilden ikke
// kunne hentes (sjekkes manuelt). Avslutter med kode 1 hvis noe er for nært.
// Bruk: node scripts/check_originality.mjs [--json rapport.json]
import fs from "node:fs";
import vm from "node:vm";
import { englishText, fetchSourceText, overlap, tooClose } from "./originality.mjs";

const src = fs.readFileSync(new URL("../src/data/useCases.ts", import.meta.url), "utf8");
const START = "export const useCases: UseCase[] = ";
const s = src.indexOf(START) + START.length;
const list = vm.runInNewContext("(" + src.slice(s, src.indexOf("\n];", s) + 2) + ")");

const rows = [];
for (const u of list.filter((x) => x.en && x.sourceUrl)) {
  try {
    const o = overlap(englishText(u.en), await fetchSourceText(u.sourceUrl));
    rows.push({ id: u.id, share: Math.round(o.share * 1000) / 10, longestRun: o.longestRun, tooClose: tooClose(o) });
  } catch (e) {
    rows.push({ id: u.id, error: e.message });
  }
}
const close = rows.filter((r) => r.tooClose);
const failed = rows.filter((r) => r.error);
console.log(`Sjekket ${rows.length} saker: ${rows.length - failed.length} mot kilden, ${failed.length} kilder utilgjengelige, ${close.length} for nær kilden.`);
for (const r of close) console.log(`FOR NÆR: ${r.id} (${r.share} % felles fraser, ${r.longestRun} like ord på rad)`);
for (const r of failed) console.log(`IKKE SJEKKET: ${r.id} (${r.error})`);
const i = process.argv.indexOf("--json");
if (i > 0) fs.writeFileSync(process.argv[i + 1], JSON.stringify(rows, null, 2));
process.exit(close.length ? 1 : 0);
