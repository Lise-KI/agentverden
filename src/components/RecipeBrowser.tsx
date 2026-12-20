"use client";

import { useState } from "react";
import Link from "next/link";
import { localePath, type Lang } from "@/i18n/lang";
import { UI } from "@/i18n/ui";

export type Recipe = {
  id: string;
  title: string;
  category: string;
  categoryName: string;
  agentNames: string[];
  source: string;
  prompt: string;
};

// Gjør [plassholdere] i malen synlige, så leseren ser hva som skal fylles inn.
function PromptText({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\])/g);
  return (
    <>
      {parts.map((p, i) => (p.startsWith("[") ? <mark key={i}>{p}</mark> : p))}
    </>
  );
}

export default function RecipeBrowser({
  recipes,
  topics,
  lang = "no",
}: {
  recipes: Recipe[];
  topics: { slug: string; name: string }[];
  lang?: Lang;
}) {
  const t = UI[lang].recipes;
  const c = UI[lang].copy;
  const [topic, setTopic] = useState("alle");
  const [index, setIndex] = useState(0);
  const [status, setStatus] = useState("");

  const pool = recipes.filter((r) => topic === "alle" || r.category === topic);
  const current = pool[index % pool.length];

  async function copy() {
    try {
      await navigator.clipboard.writeText(current.prompt);
      setStatus(c.doneLong);
    } catch {
      setStatus(c.failed);
    }
  }

  if (!current) return null;

  return (
    <>
      <div className="section__head">
        <h2>{t.heading}</h2>
        <div className="chips" role="group" aria-label={t.pickTopic}>
          {[{ slug: "alle", name: t.all }, ...topics].map((t) => (
            <button
              key={t.slug}
              type="button"
              className="chip"
              aria-pressed={topic === t.slug}
              onClick={() => {
                setTopic(t.slug);
                setIndex(0);
                setStatus("");
              }}
            >
              {t.name}
            </button>
          ))}
        </div>
      </div>

      <div className="cookbook__body">
        <ol className="recipe-index" aria-label={t.index}>
          {pool.map((r, i) => (
            <li key={r.id}>
              <button
                type="button"
                aria-current={r.id === current.id ? "true" : undefined}
                onClick={() => {
                  setIndex(i);
                  setStatus("");
                }}
              >
                <strong>{r.title}</strong>
                <span>{r.categoryName}</span>
              </button>
            </li>
          ))}
        </ol>

        <div className="cookbook__cards">
          <article className="recipe" aria-live="polite">
            <h3>
              <Link href={localePath(lang, `/bruk/${current.id}`)}>{current.title}</Link>
            </h3>
            <dl className="recipe__facts">
              <div>
                <dt>{t.topic}</dt>
                <dd>{current.categoryName}</dd>
              </div>
              <div>
                <dt>{t.usedWith}</dt>
                <dd>{current.agentNames.join(", ")}</dd>
              </div>
              <div>
                <dt>{t.source}</dt>
                <dd>{current.source}</dd>
              </div>
            </dl>
            <p className="recipe__prompt">
              <PromptText text={current.prompt} />
            </p>
            <div className="recipe__actions">
              <button className="btn btn--primary" type="button" onClick={copy}>
                {c.button}
              </button>
              <Link href={localePath(lang, `/bruk/${current.id}`)}>{t.readAll}</Link>
              <p className="recipe__status" aria-live="polite">
                {status}
              </p>
            </div>
          </article>
          {pool.length > 1 && (
            <div className="cookbook__more">
              <p className="cookbook__count">
                {t.counter((index % pool.length) + 1, pool.length)}
              </p>
              <button
                type="button"
                className="btn btn--quiet"
                onClick={() => {
                  setIndex((i) => i + 1);
                  setStatus("");
                }}
              >
                {t.next}
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
