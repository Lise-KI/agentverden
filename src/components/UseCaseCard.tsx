import Link from "next/link";
import { UseCase, hasPage } from "@/data/useCases";
import AgentIcon from "@/components/AgentIcon";
import VoteButton from "@/components/VoteButton";
import { agentName, categoryName, ucSource, ucText } from "@/i18n/content";
import { localePath, type Lang } from "@/i18n/lang";
import { UI } from "@/i18n/ui";

export default function UseCaseCard({ item, lang = "no" }: { item: UseCase; lang?: Lang }) {
  const href = hasPage(item) ? localePath(lang, `/bruk/${item.id}`) : null;
  const text = ucText(item, lang);

  return (
    <article className="card">
      <p className="card__topic">
        {item.isNew && <span className="tag tag--new">{UI[lang].isNew}</span>}
        <span>{categoryName(item.category, lang)}</span>
      </p>
      <h3>{href ? <Link href={href}>{text.title}</Link> : text.title}</h3>
      <p className="card__desc">{text.description}</p>
      <div className="card__meta">
        {item.agents.map((a) => (
          <span key={a} className="card__agent">
            <AgentIcon slug={a} size={14} />
            {agentName(a, lang)}
          </span>
        ))}
        <span>{ucSource(item, lang)}</span>
        {text.accounts && <span>{text.accounts}</span>}
        {href && (
          <span className="card__vote">
            <VoteButton id={item.id} lang={lang} />
          </span>
        )}
      </div>
    </article>
  );
}
