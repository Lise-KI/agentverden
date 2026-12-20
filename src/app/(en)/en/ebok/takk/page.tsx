import { ThanksView, thanksMetadata } from "@/views/EbookView";

export const metadata = thanksMetadata("en");

export default function Page() {
  return <ThanksView lang="en" />;
}
