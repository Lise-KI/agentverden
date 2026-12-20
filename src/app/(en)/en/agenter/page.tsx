import { AgentsView, agentsMetadata } from "@/views/ListViews";

export const metadata = agentsMetadata("en");

export default function Page() {
  return <AgentsView lang="en" />;
}
