import type { Metadata } from "next";
import { Figtree, Rethink_Sans } from "next/font/google";
import SponsorBar from "@/components/SponsorBar";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { sunThemeScript } from "@/lib/sunTheme";
import { BASE_URL, OG_IMAGE, htmlLang, localePath, ogLocale, type Lang } from "@/i18n/lang";
import { UI } from "@/i18n/ui";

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

const TITLES: Record<Lang, string> = {
  no: "Agentverden – lær å bruke AI-agenter i hverdagen",
  en: "Agentverden – learn to use AI agents in everyday life",
};

// Felles metadata for hver rot-layout (norsk i /, engelsk i /en/).
export function rootMetadata(lang: Lang): Metadata {
  return {
    title: { default: TITLES[lang], template: "%s · Agentverden" },
    description: UI[lang].tagline,
    metadataBase: new URL(BASE_URL),
    alternates: {
      canonical: localePath(lang, "/"),
      languages: { nb: "/", en: "/en/", "x-default": "/" },
      types: { "application/rss+xml": `${BASE_URL}${localePath(lang, "/rss.xml")}` },
    },
    openGraph: { type: "website", locale: ogLocale[lang], siteName: "Agentverden", images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", images: [OG_IMAGE.url] },
    verification: { google: "fRYdDeg-9MRkadrToEAWbAUGz1N8z6DHv24I_GN15r4" },
  };
}

export default function RootShell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html
      lang={htmlLang[lang]}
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
          {UI[lang].skip}
        </a>
        <SiteHeader lang={lang} />
        <div id="innhold" className="flex-1">
          {children}
        </div>
        <SiteFooter lang={lang} />
        <SponsorBar lang={lang} />
      </body>
    </html>
  );
}
