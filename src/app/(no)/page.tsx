import HomeView, { homeMetadata } from "@/views/HomeView";

export const metadata = homeMetadata("no");

export default function Page() {
  return <HomeView lang="no" />;
}
