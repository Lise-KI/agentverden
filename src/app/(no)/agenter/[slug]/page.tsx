import { AgentView, agentMetadata, agentParams } from "@/views/ListViews";

export const generateStaticParams = agentParams;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  return agentMetadata((await params).slug, "no");
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  return <AgentView slug={(await params).slug} lang="no" />;
}
