import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import AgentIcon from "@/components/AgentIcon";
import UseCaseGrid from "@/components/UseCaseGrid";
import NewsletterSignup from "@/components/NewsletterSignup";
import JsonLd from "@/components/JsonLd";
import { agents } from "@/data/agents";
import { useCases } from "@/data/useCases";
import { articles } from "@/data/articles";

export function generateStaticParams() {
  return agents.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const agent = agents.find((a) => a.slug === slug);
  if (!agent) return {};

  const items = useCases.filter((u) => u.agents.includes(slug));
  const description = `${items.length} eksempel${
    items.length === 1 ? "" : "er"
  } på ekte ting folk gjør med ${agent.name}.`;

  return {
    title: agent.name,
    description,
    alternates: { canonical: `/agenter/${slug}/` },
  };
}

export default async function AgentPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const agent = agents.find((a) => a.slug === slug);
  if (!agent) notFound();

  const items = useCases.filter((u) => u.agents.includes(slug));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${agent.name}: eksempler på bruk av AI-agenter`,
    url: `https://agentverden.no/agenter/${slug}/`,
    inLanguage: "nb-NO",
    isPartOf: { "@type": "WebSite", name: "Agentverden", url: "https://agentverden.no/" },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: items.length,
      itemListElement: items.map((u, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: u.title,
        ...(articles[u.id] ? { url: `https://agentverden.no/bruk/${u.id}/` } : {}),
      })),
    },
  };

  return (
    <div className="container page">
      <main>
        <JsonLd data={jsonLd} />
        <header className="page-head">
          <nav className="crumbs" aria-label="Brødsmuler">
            <Link href="/">Forsiden</Link>
            <span aria-hidden="true">/</span>
            <Link href="/agenter">Agenter</Link>
          </nav>
          <h1 className="flex items-center gap-3">
            <AgentIcon slug={agent.slug} size={44} />
            {agent.name}
          </h1>
          <p className="shelf__count">
            {items.length} use case{items.length === 1 ? "" : "s"}
          </p>
        </header>
        {items.length > 0 ? (
          <UseCaseGrid items={items} />
        ) : (
          <p className="text-sm text-neutral-500">
            Ingen use cases registrert for denne agenten ennå.
          </p>
        )}
        <div className="section">
          <NewsletterSignup />
        </div>
      </main>
    </div>
  );
}
