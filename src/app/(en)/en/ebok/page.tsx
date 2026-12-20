import { EbookView, ebookMetadata } from "@/views/EbookView";

export const metadata = ebookMetadata("en");

export default function Page() {
  return <EbookView lang="en" />;
}
