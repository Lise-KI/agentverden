import Link from "next/link";
import { categories } from "@/data/categories";
import { useCases } from "@/data/useCases";
import { localePath, type Lang } from "@/i18n/lang";

// Enkle strekikoner, tegnet for Agentverden (24 x 24, strek i currentColor).
const ICON: Record<string, string> = {
  "programvare-devops": "M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 6l-3 12",
  "jobb-drift": "M5 7h14a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9a2 2 0 012-2zM9 7V5h6v2M3 13h18",
  "reise-bestilling": "M3 13l18-7-5 14-3-6-6-1z",
  "hus-hverdag": "M4 11l8-7 8 7v9H4zM10 20v-5h4v5",
  "salg-markedsforing": "M4 10v4h3l6 4V6L7 10H4zM17 9a4 4 0 010 6",
  "shopping-errend": "M5 8h14l-1 12H6zM9 8V6a3 3 0 016 0v2",
  "penger-regninger":
    "M12 4a8 8 0 110 16 8 8 0 010-16zM14.5 9.5c-.5-1-1.5-1.5-2.5-1.5-1.5 0-2.5.8-2.5 2s1 1.7 2.5 2 2.5.8 2.5 2-1 2-2.5 2c-1 0-2-.5-2.5-1.5M12 6.5V8M12 16v1.5",
  "innhold-kreativt": "M4 20l4-1 11-11-3-3L5 16zM14 7l3 3",
  "forskning-kunnskap": "M10.5 4.5a6 6 0 110 12 6 6 0 010-12zM15 15l5 5",
  "spill-simulering":
    "M7 8h10a4 4 0 014 4v2a4 4 0 01-4 4H7a4 4 0 01-4-4v-2a4 4 0 014-4zM8 11v4M6 13h4M15.5 12.5h.01M17.5 14.5h.01",
  "sikkerhet-vitenskap": "M12 3l7 3v6c0 4-3 7.5-7 9-4-1.5-7-5-7-9V6zM9 12l2 2 4-4",
  alle: "M5.5 4h4A1.5 1.5 0 0111 5.5v4A1.5 1.5 0 019.5 11h-4A1.5 1.5 0 014 9.5v-4A1.5 1.5 0 015.5 4zM14.5 4h4A1.5 1.5 0 0120 5.5v4a1.5 1.5 0 01-1.5 1.5h-4A1.5 1.5 0 0113 9.5v-4A1.5 1.5 0 0114.5 4zM5.5 13h4a1.5 1.5 0 011.5 1.5v4A1.5 1.5 0 019.5 20h-4A1.5 1.5 0 014 18.5v-4A1.5 1.5 0 015.5 13zM16.5 13.5v6M13.5 16.5h6",
};

function Icon({ d }: { d: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="32"
      height="32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}

const T = {
  no: { all: "Alle emner", examples: " eksempler", topics: " emner" },
  en: { all: "All topics", examples: " examples", topics: " topics" },
};

// Emneruter på forsiden: ett ikon og et kort navn per emne, flest eksempler først.
export default function CategoryTiles({ lang }: { lang: Lang }) {
  const t = T[lang];
  const tiles = categories
    .map((c) => ({
      slug: c.slug,
      name: lang === "en" ? c.en.short : c.short,
      n: useCases.filter((u) => u.category === c.slug).length,
    }))
    .filter((c) => c.n > 0)
    .sort((a, b) => b.n - a.n);

  return (
    <ul className="tiles">
      {tiles.map((c) => (
        <li key={c.slug}>
          <Link href={localePath(lang, `/emner/${c.slug}`)} className="tile">
            <Icon d={ICON[c.slug] ?? ICON.alle} />
            <span>{c.name}</span>
            <small>
              {c.n}
              <span className="visually-hidden">{t.examples}</span>
            </small>
          </Link>
        </li>
      ))}
      <li>
        <Link href={localePath(lang, "/emner")} className="tile">
          <Icon d={ICON.alle} />
          <span>{t.all}</span>
          <small>
            {tiles.length}
            <span className="visually-hidden">{t.topics}</span>
          </small>
        </Link>
      </li>
    </ul>
  );
}
