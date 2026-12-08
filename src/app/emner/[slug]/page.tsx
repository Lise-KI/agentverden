import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import UseCaseGrid from "@/components/UseCaseGrid";
import NewsletterSignup from "@/components/NewsletterSignup";
import JsonLd from "@/components/JsonLd";
import { categories } from "@/data/categories";
import { useCases } from "@/data/useCases";
import { articles } from "@/data/articles";

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = categories.find((c) => c.slug === slug);
  if (!category) return {};

  return {
    title: category.name,
    description: category.description,
    alternates: { canonical: `/emner/${slug}/` },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = categories.find((c) => c.slug === slug);
  if (!category) notFound();

  const items = useCases.filter((u) => u.category === slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${category.name}: eksempler på bruk av AI-agenter`,
    description: category.description,
    url: `https://agentverden.no/emner/${slug}/`,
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
            <Link href="/emner">Emner</Link>
          </nav>
          <h1>{category.name}</h1>
          <p>{category.description}</p>
          <p className="shelf__count">{items.length} eksempler</p>
        </header>
        {items.length > 0 ? (
          <UseCaseGrid items={items} />
        ) : (
          <p className="text-sm text-neutral-500">
            Ingen use cases registrert i dette emnet ennå.
          </p>
        )}
        <div className="section">
          <NewsletterSignup />
        </div>
      </main>
    </div>
  );
}
