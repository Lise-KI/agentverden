"use client";

import { useEffect, useState } from "react";
import type { Lang } from "@/i18n/lang";
import { UI } from "@/i18n/ui";

// Ekte stemmer lagret hos Cloudflare (se worker/index.ts). Hver nettleser kan
// stemme én gang per oppføring; trykker du igjen, trekkes stemmen tilbake.
// Svarer ikke API-et (f.eks. før databasen er koblet til), vises ingen knapp.
let allVotes: Promise<Record<string, number> | null> | null = null;
export function loadVotes() {
  if (!allVotes) {
    allVotes = fetch("/api/votes", { cache: "no-store" })
      .then((r) =>
        r.ok && (r.headers.get("content-type") ?? "").includes("json")
          ? r.json()
          : null,
      )
      .catch(() => null);
  }
  return allVotes;
}

const key = (id: string) => `av_vote_${id}`;

function readVoted(id: string) {
  try {
    return localStorage.getItem(key(id)) === "1";
  } catch {
    return false; // lagring utilgjengelig: knappen virker fortsatt
  }
}

export default function VoteButton({ id, lang = "no" }: { id: string; lang?: Lang }) {
  const tv = UI[lang].vote;
  const [count, setCount] = useState<number | null>(null);
  const [voted, setVoted] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let alive = true;
    loadVotes().then((v) => {
      if (!alive || !v) return;
      setCount(v[id] ?? 0);
      setVoted(readVoted(id));
    });
    return () => {
      alive = false;
    };
  }, [id]);

  async function toggle() {
    if (busy) return;
    const delta = voted ? -1 : 1;
    setBusy(true);
    setVoted(!voted);
    setCount((c) => Math.max(0, (c ?? 0) + delta));
    try {
      const r = await fetch("/api/vote", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ id, delta }),
      });
      if (!r.ok) throw new Error(String(r.status));
      const data = (await r.json()) as { n: number };
      setCount(data.n);
      try {
        localStorage.setItem(key(id), delta === 1 ? "1" : "0");
      } catch {
        /* ignorer */
      }
    } catch {
      // Tilbakestill hvis lagringen feilet.
      setVoted(voted);
      setCount((c) => Math.max(0, (c ?? 0) - delta));
    } finally {
      setBusy(false);
    }
  }

  if (count === null) return null;

  return (
    <button
      type="button"
      onClick={toggle}
      disabled={busy}
      aria-pressed={voted}
      aria-label={voted ? tv.remove : tv.add}
      title={voted ? tv.remove : tv.addShort}
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold transition-colors ${
        voted
          ? "bg-brand text-[var(--on-brand)]"
          : "bg-neutral-100 text-neutral-800 hover:bg-[var(--paper-3)]"
      }`}
    >
      <span aria-hidden="true">▲</span>
      <span>{count}</span>
    </button>
  );
}
