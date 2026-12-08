import { UseCase } from "@/data/useCases";
import UseCaseCard from "@/components/UseCaseCard";

export default function UseCaseGrid({
  items,
  listClassName = "cards",
}: {
  items: UseCase[];
  listClassName?: string;
}) {
  return (
    <ul className={listClassName}>
      {items.map((u) => (
        <li key={u.id} style={{ display: "grid" }}>
          <UseCaseCard item={u} />
        </li>
      ))}
    </ul>
  );
}
