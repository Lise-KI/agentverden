import { NewsView, newsMetadata } from "@/views/ListViews";

export const metadata = newsMetadata("no");

export default function Page() {
  return <NewsView lang="no" />;
}
