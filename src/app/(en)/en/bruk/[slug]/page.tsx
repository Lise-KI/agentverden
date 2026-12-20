import ArticleView, { articleMetadata, articleParams } from "@/views/ArticleView";

export const generateStaticParams = articleParams;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  return articleMetadata((await params).slug, "en");
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  return <ArticleView slug={(await params).slug} lang="en" />;
}
