import { TopicsView, topicsMetadata } from "@/views/ListViews";

export const metadata = topicsMetadata("en");

export default function Page() {
  return <TopicsView lang="en" />;
}
