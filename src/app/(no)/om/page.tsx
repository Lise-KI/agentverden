import { AboutView, aboutMetadata } from "@/views/InfoViews";

export const metadata = aboutMetadata("no");

export default function Page() {
  return <AboutView lang="no" />;
}
