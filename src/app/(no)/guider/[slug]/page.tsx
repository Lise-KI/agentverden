import { GuideView, guideMetadata, guideParams } from "@/views/GuideView";

export const generateStaticParams = guideParams;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  return guideMetadata((await params).slug, "no");
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  return <GuideView slug={(await params).slug} lang="no" />;
}
