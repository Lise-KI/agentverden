import { NewsView, newsMetadata } from "@/views/ListViews";

export const metadata = newsMetadata("en");

export default function Page() {
  return <NewsView lang="en" />;
}
