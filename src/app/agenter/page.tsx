import Link from "next/link";
import type { Metadata } from "next";
import AgentIcon from "@/components/AgentIcon";
import { agents } from "@/data/agents";
import { useCases, hasPage } from "@/data/useCases";

export const metadata: Metadata = {
  title: "Alle agenter",
  description: "Alle AI-agenter vi dekker på Agentverden.",
  alternates: { canonical: "/agenter/" },
};

export default function AgenterPage() {
  return (
    <div className="container page">
      <main>
        <header className="page-head">
          <h1>Agenter</h1>
          <p>Se hva folk gjør med hver av AI-agentene vi følger med på.</p>
        </header>
        <ul className="shelf">
          {agents.map((a) => {
            const n = useCases.filter(
              (u) => hasPage(u) && u.agents.includes(a.slug)
            ).length;
            return (
              <li key={a.slug}>
                <Link href={`/agenter/${a.slug}`}>
                  <span className="flex items-center gap-3">
                    <AgentIcon slug={a.slug} size={32} />
                    <strong>{a.name}</strong>
                  </span>
                  <span className="shelf__count">{n} artikler</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </main>
    </div>
  );
}
