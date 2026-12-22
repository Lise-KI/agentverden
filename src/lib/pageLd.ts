// Enkel strukturert data for oversikts- og infosider: sidetype pluss
// brødsmulesti, så Google forstår hvor siden hører hjemme.
import { BASE_URL, localePath, schemaLang, type Lang } from "@/i18n/lang";

const HOME: Record<Lang, string> = { no: "Forsiden", en: "Home" };

export function pageLd(opts: {
  lang: Lang;
  path: string; // norsk sti, f.eks. "/emner/"
  name: string;
  description?: string;
  type?: "WebPage" | "CollectionPage" | "AboutPage";
}) {
  const { lang, path, name, description, type = "WebPage" } = opts;
  const url = `${BASE_URL}${localePath(lang, path)}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": type,
        name,
        ...(description ? { description } : {}),
        url,
        inLanguage: schemaLang[lang],
        isPartOf: { "@type": "WebSite", name: "Agentverden", url: `${BASE_URL}/` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: HOME[lang], item: `${BASE_URL}${localePath(lang, "/")}` },
          { "@type": "ListItem", position: 2, name, item: url },
        ],
      },
    ],
  };
}
