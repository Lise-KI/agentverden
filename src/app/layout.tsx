import type { Metadata } from "next";
import { Figtree, Rethink_Sans } from "next/font/google";
import "./globals.css";
import SponsorBar from "@/components/SponsorBar";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { sunThemeScript } from "@/lib/sunTheme";

const bodyFont = Figtree({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const displayFont = Rethink_Sans({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["800"],
});

export const metadata: Metadata = {
  title: {
    default: "Agentverden – lær å bruke AI-agenter i hverdagen",
    template: "%s · Agentverden",
  },
  description:
    "Lær å bruke AI-agenter i hverdagen, med konkrete eksempler forklart på norsk.",
  metadataBase: new URL("https://agentverden.no"),
  alternates: {
    canonical: "/",
    types: {
      "application/rss+xml": "https://agentverden.no/rss.xml",
    },
  },
  verification: {
    google: "fRYdDeg-9MRkadrToEAWbAUGz1N8z6DHv24I_GN15r4",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="no"
      className={`${bodyFont.variable} ${displayFont.variable} h-full antialiased`}
      data-theme="light"
      // Skriptet under setter data-theme før React tar over.
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: sunThemeScript }} />
      </head>
      <body className="flex min-h-full flex-col pb-[var(--sponsor-bar-height)]">
        <a className="skip" href="#innhold">
          Hopp til innholdet
        </a>
        <SiteHeader />
        <div id="innhold" className="flex-1">
          {children}
        </div>
        <SiteFooter />
        <SponsorBar />
      </body>
    </html>
  );
}
