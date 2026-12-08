import type { Metadata } from "next";
import UseCaseGrid from "@/components/UseCaseGrid";
import { useCases } from "@/data/useCases";

export const metadata: Metadata = {
  title: "Nytt",
  description: "De nyeste use casene lagt til på Agentverden.",
  alternates: { canonical: "/nytt/" },
};

export default function NyttPage() {
  const sorted = [...useCases].sort(
    (a, b) =>
      (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0) ||
      (b.dateAdded ?? "").localeCompare(a.dateAdded ?? "")
  );
  return (
    <div className="container page">
      <main>
        <header className="page-head">
          <h1>Nyeste use cases</h1>
          <p>Alle {sorted.length} eksemplene, de nyeste først.</p>
        </header>
        <UseCaseGrid items={sorted} />
      </main>
    </div>
  );
}
