import "./globals.css";
import Link from "next/link";
import type { Metadata } from "next";
import RootShell from "@/components/RootShell";

// Felles 404-side. Siden har to rot-layouter (norsk og engelsk), så denne
// står utenfor begge og tegner hele siden selv.
export const metadata: Metadata = {
  title: "Fant ikke siden · Agentverden",
  robots: { index: false, follow: false },
};

export default function GlobalNotFound() {
  return (
    <RootShell lang="no">
      <div className="container page">
        <main className="max-w-2xl space-y-4">
          <h1 className="heading-stripe text-4xl sm:text-5xl mb-6">Fant ikke siden</h1>
          <p>
            Siden finnes ikke, eller den er flyttet. <Link href="/" className="prose-link">Gå til forsiden</Link>.
          </p>
          <p lang="en">
            Page not found. <Link href="/en/" className="prose-link">Go to the English front page</Link>.
          </p>
        </main>
      </div>
    </RootShell>
  );
}
