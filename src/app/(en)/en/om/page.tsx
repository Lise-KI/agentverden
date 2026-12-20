import { AboutView, aboutMetadata } from "@/views/InfoViews";

export const metadata = aboutMetadata("en");

export default function Page() {
  return <AboutView lang="en" />;
}
