import { AgentsView, agentsMetadata } from "@/views/ListViews";

export const metadata = agentsMetadata("no");

export default function Page() {
  return <AgentsView lang="no" />;
}
