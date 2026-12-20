import { TopicView, topicMetadata, topicParams } from "@/views/ListViews";

export const generateStaticParams = topicParams;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  return topicMetadata((await params).slug, "no");
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  return <TopicView slug={(await params).slug} lang="no" />;
}
