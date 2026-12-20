import { ToolsView, toolsMetadata } from "@/views/InfoViews";

export const metadata = toolsMetadata("en");

export default function Page() {
  return <ToolsView lang="en" />;
}
