import type { Metadata } from "next";
import HomeView from "@/views/HomeView";
import { SponsorBar } from "@/components/Ads";

// Forhåndsvisning for annonsører: forsiden med alle annonseplassene vist
// som tomme, merkede plasser. Skjult for Google, og ikke i sitemap.
export const metadata: Metadata = {
  title: "Annonseplassene på forsiden",
  robots: { index: false, follow: false },
};

export default function AdPreviewPage() {
  return (
    <>
      <p className="container ad-preview-note">
        Forhåndsvisning av annonseplassene. Plassene vises bare på den ekte forsiden når de er solgt.
      </p>
      <HomeView lang="no" adPreview />
      <SponsorBar lang="no" preview />
    </>
  );
}
