import Link from "next/link";
import type { Metadata } from "next";
import { categories } from "@/data/categories";
import { useCases } from "@/data/useCases";

export const metadata: Metadata = {
  title: "Alle emner",
  description: "Alle emnekategorier for AI-agent-use cases på Agentverden.",
  alternates: { canonical: "/emner/" },
};

export default function EmnerPage() {
  return (
    <div className="container page">
      <main>
        <header className="page-head">
          <h1>Emner</h1>
          <p>Finn eksempler etter hva du vil ha hjelp til.</p>
        </header>
        <ul className="shelf">
          {categories.map((c) => {
            const n = useCases.filter((u) => u.category === c.slug).length;
            return (
              <li key={c.slug}>
                <Link href={`/emner/${c.slug}`}>
                  <strong>{c.name}</strong>
                  <small>{c.description}</small>
                  <span className="shelf__count">{n} eksempler</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </main>
    </div>
  );
}
