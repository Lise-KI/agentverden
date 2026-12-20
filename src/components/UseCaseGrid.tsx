import { UseCase } from "@/data/useCases";
import UseCaseCard from "@/components/UseCaseCard";
import type { Lang } from "@/i18n/lang";

export default function UseCaseGrid({
  items,
  listClassName = "cards",
  lang = "no",
}: {
  items: UseCase[];
  listClassName?: string;
  lang?: Lang;
}) {
  return (
    <ul className={listClassName}>
      {items.map((u) => (
        <li key={u.id} style={{ display: "grid" }}>
          <UseCaseCard item={u} lang={lang} />
        </li>
      ))}
    </ul>
  );
}
