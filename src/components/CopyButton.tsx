"use client";

import { useState } from "react";
import type { Lang } from "@/i18n/lang";
import { UI } from "@/i18n/ui";

export default function CopyButton({ text, lang = "no" }: { text: string; lang?: Lang }) {
  const t = UI[lang].copy;
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        } catch {
          /* utklippstavle utilgjengelig: teksten kan markeres manuelt */
        }
      }}
      className="btn btn--primary"
    >
      {copied ? t.done : t.button}
    </button>
  );
}
