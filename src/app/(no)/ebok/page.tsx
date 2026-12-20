import { EbookView, ebookMetadata } from "@/views/EbookView";

export const metadata = ebookMetadata("no");

export default function Page() {
  return <EbookView lang="no" />;
}
