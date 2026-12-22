import { GuidesView, guidesMetadata } from "@/views/GuideView";

export const metadata = guidesMetadata("en");

export default function Page() {
  return <GuidesView lang="en" />;
}
