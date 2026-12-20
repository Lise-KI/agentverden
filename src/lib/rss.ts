import { useCases } from "@/data/useCases";
import { articles } from "@/data/articles";
import { ucText } from "@/i18n/content";
import { BASE_URL, localePath, type Lang } from "@/i18n/lang";
import { UI } from "@/i18n/ui";

function escapeXml(str: string) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

// RSS-strøm per språk: /rss.xml (norsk) og /en/rss.xml (engelsk).
export function rssResponse(lang: Lang) {
  const home = `${BASE_URL}${localePath(lang, "/")}`;
  const items = useCases
    .map((u) => {
      const text = ucText(u, lang);
      const link = articles[u.id] ? `${BASE_URL}${localePath(lang, `/bruk/${u.id}/`)}` : `${home}#${u.id}`;
      return `
    <item>
      <title>${escapeXml(text.title)}</title>
      <description>${escapeXml(text.description)}</description>
      <link>${link}</link>
      <guid>${link}</guid>
    </item>`;
    })
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Agentverden</title>
    <link>${home.replace(/\/$/, "")}</link>
    <description>${escapeXml(UI[lang].tagline)}</description>
    <language>${lang === "no" ? "nb-NO" : "en"}</language>
    ${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
