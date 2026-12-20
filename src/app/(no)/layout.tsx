import "../globals.css";
import RootShell, { rootMetadata } from "@/components/RootShell";

export const metadata = rootMetadata("no");

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="no">{children}</RootShell>;
}
