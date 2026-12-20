import { TopicsView, topicsMetadata } from "@/views/ListViews";

export const metadata = topicsMetadata("no");

export default function Page() {
  return <TopicsView lang="no" />;
}
