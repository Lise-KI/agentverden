import Link from "next/link";
import { UseCase, hasPage } from "@/data/useCases";
import { agents } from "@/data/agents";
import { categories } from "@/data/categories";
import AgentIcon from "@/components/AgentIcon";
import VoteButton from "@/components/VoteButton";

function agentName(slug: string) {
  return agents.find((a) => a.slug === slug)?.name ?? slug;
}

function categoryName(slug: string) {
  return categories.find((c) => c.slug === slug)?.name ?? slug;
}

export default function UseCaseCard({ item }: { item: UseCase }) {
  const href = hasPage(item) ? `/bruk/${item.id}` : null;

  return (
    <article className="card">
      <p className="card__topic">
        {item.isNew && <span className="tag tag--new">Ny</span>}
        <span>{categoryName(item.category)}</span>
      </p>
      <h3>{href ? <Link href={href}>{item.title}</Link> : item.title}</h3>
      <p className="card__desc">{item.description}</p>
      <div className="card__meta">
        {item.agents.map((a) => (
          <span key={a} className="card__agent">
            <AgentIcon slug={a} size={14} />
            {agentName(a)}
          </span>
        ))}
        <span>{item.sourceDate ? `${item.source}, ${item.sourceDate}` : item.source}</span>
        {item.accounts && <span>{item.accounts}</span>}
        {href && (
          <span className="card__vote">
            <VoteButton id={item.id} />
          </span>
        )}
      </div>
    </article>
  );
}
