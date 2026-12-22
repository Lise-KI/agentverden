import { GuidesView, guidesMetadata } from "@/views/GuideView";

export const metadata = guidesMetadata("no");

export default function Page() {
  return <GuidesView lang="no" />;
}
