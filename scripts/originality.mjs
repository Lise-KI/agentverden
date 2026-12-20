// Sjekker at engelsk tekst er skrevet med egne ord og ikke ligger tett opp
// til kildeteksten (Google kan ellers se den som kopiert innhold).
// Brukes av daily_update.mjs for nye saker og av check_originality.mjs for
// hele katalogen.

const words = (s) =>
  String(s || "")
    .toLowerCase()
    .replace(/<[^>]+>/g, " ")
    .replace(/&[a-z#0-9]+;/g, " ")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);

const shingles = (list, n) => {
  const set = new Set();
  for (let i = 0; i + n <= list.length; i++) set.add(list.slice(i, i + n).join(" "));
  return set;
};

// Tekst fra en HTML-side, uten skript og stil.
export function htmlToText(html) {
  return String(html || "")
    .replace(/<(script|style|noscript)[\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^>]+>/g, " ");
}

// share: andel av tekstens 6-ordsfraser som også står i kilden.
// longestRun: lengste sammenhengende ordrekke som er lik kilden.
export function overlap(text, source) {
  const a = words(text);
  const b = words(source);
  const src6 = shingles(b, 6);
  const mine6 = shingles(a, 6);
  let hit = 0;
  for (const s of mine6) if (src6.has(s)) hit++;
  const share = mine6.size ? hit / mine6.size : 0;
  // Lengste felles ordrekke (via 4-ordsfraser som ankre).
  const src4 = shingles(b, 4);
  let run = 0;
  let longestRun = 0;
  for (let i = 0; i + 4 <= a.length; i++) {
    if (src4.has(a.slice(i, i + 4).join(" "))) {
      run = run ? run + 1 : 4;
      longestRun = Math.max(longestRun, run);
    } else run = 0;
  }
  return { share, longestRun };
}

// Grenser: over 10 % felles 6-ordsfraser, eller 12 like ord på rad, regnes
// som for nær kilden og må skrives om.
export const LIMITS = { share: 0.1, longestRun: 12 };

export function tooClose(result) {
  return result.share > LIMITS.share || result.longestRun >= LIMITS.longestRun;
}

export async function fetchSourceText(url, timeoutMs = 15000) {
  const res = await fetch(url, {
    signal: AbortSignal.timeout(timeoutMs),
    headers: { "user-agent": "Mozilla/5.0 (compatible; AgentverdenOriginalityCheck/1.0)" },
    redirect: "follow",
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return htmlToText(await res.text());
}

export function englishText(en) {
  return ["title", "description", "whatTheyDid", "howItWent", "worthKnowing", "promptTemplate"]
    .map((k) => en?.[k] || "")
    .join(" ");
}
