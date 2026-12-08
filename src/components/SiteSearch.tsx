"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useCases, hasPage } from "@/data/useCases";
import { agents } from "@/data/agents";
import { categories } from "@/data/categories";

function agentName(slug: string) {
  return agents.find((a) => a.slug === slug)?.name ?? slug;
}

function categoryName(slug: string) {
  return categories.find((c) => c.slug === slug)?.name ?? slug;
}

// Enkelt klient-søk mot alle use cases som faktisk har en egen side.
// Ingen backend nødvendig — nettsiden bygges statisk, så dataene ligger
// allerede i nettleseren.
export default function SiteSearch() {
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
            const haystack = [
              u.title,
              u.description,
              ...u.agents.map(agentName),
              categoryName(u.category),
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
    <div ref={containerRef} className="search">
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
          placeholder="Søk, for eksempel «refusjon»"
          aria-label="Søk i alle eksemplene"
        />
      </form>
      {open && trimmed.length > 0 && (
        <div className="search__results">
          {trimmed.length < 2 ? (
            <p className="search__empty">Skriv minst 2 tegn for å søke.</p>
          ) : results.length === 0 ? (
            <p className="search__empty">Ingen treff for «{query.trim()}»</p>
          ) : (
            <ul>
              {results.map((u) => (
                <li key={u.id}>
                  <Link
                    href={`/bruk/${u.id}`}
                    onClick={() => {
                      setOpen(false);
                      setQuery("");
                    }}
                  >
                    <strong>{u.title}</strong>
                    <span>{u.description}</span>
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
