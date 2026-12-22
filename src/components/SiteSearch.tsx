"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useCases, hasPage } from "@/data/useCases";
import { agentName, categoryName, ucText } from "@/i18n/content";
import { localePath, type Lang } from "@/i18n/lang";
import { UI } from "@/i18n/ui";

// Enkelt klient-søk mot alle use cases som faktisk har en egen side.
// Ingen backend nødvendig — nettsiden bygges statisk, så dataene ligger
// allerede i nettleseren.
// size="large" er det store søket på forsiden, med egen søkeknapp.
export default function SiteSearch({
  lang = "no",
  size = "header",
}: {
  lang?: Lang;
  size?: "header" | "large";
}) {
  const large = size === "large";
  const t = UI[lang].search;
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const trimmed = query.trim().toLowerCase();
  const results =
    trimmed.length >= 2
      ? useCases
          .filter(hasPage)
          .filter((u) => {
            const text = ucText(u, lang);
            const haystack = [
              text.title,
              text.description,
              ...u.agents.map((a) => agentName(a, lang)),
              categoryName(u.category, lang),
            ]
              .join(" ")
              .toLowerCase();
            return haystack.includes(trimmed);
          })
          .slice(0, 8)
      : [];

  // Knappen gjør søket synlig og eksplisitt: trykk på "Søk" (eller Enter)
  // åpner/tvinger fram resultatene, selv om feltet allerede har fokus.
  function runSearch(e?: FormEvent) {
    e?.preventDefault();
    setOpen(true);
    inputRef.current?.focus();
  }

  return (
    <div ref={containerRef} className={large ? "search search--large" : "search"}>
      <form onSubmit={runSearch} role="search">
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => trimmed.length >= 2 && setOpen(true)}
          placeholder={t.placeholder}
          aria-label={t.aria}
        />
        {large && <button type="submit">{t.button}</button>}
      </form>
      {open && trimmed.length > 0 && (
        <div className="search__results">
          {trimmed.length < 2 ? (
            <p className="search__empty">{t.tooShort}</p>
          ) : results.length === 0 ? (
            <p className="search__empty">{t.none(query.trim())}</p>
          ) : (
            <ul>
              {results.map((u) => (
                <li key={u.id}>
                  <Link
                    href={localePath(lang, `/bruk/${u.id}`)}
                    onClick={() => {
                      setOpen(false);
                      setQuery("");
                    }}
                  >
                    <strong>{ucText(u, lang).title}</strong>
                    <span>{ucText(u, lang).description}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
