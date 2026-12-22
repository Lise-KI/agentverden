#!/usr/bin/env python3
"""Genererer docs/<slug>.pdf fra docs/ebok.md.

Bruker samme strenge parsing-regler som src/lib/ebok.ts (kun # tittel,
## overskrifter, avsnitt og **fet**), bygger en frittstående HTML-fil i
nettstedets farger (grønt omslag, Public Sans) og printer den til PDF med
lokalt installert Google Chrome (headless).

PDF-en kopieres også til adressene nettstedet og e-posten fra Brevo bruker:
  norsk:   public/ebok.pdf og public/f/02dc103e1448/10-ting-nordmenn-kan-gjore-med-ai.pdf
           (den siste er lenken i Brevo-e-posten og må beholde navnet)
  engelsk: public/ebook.pdf

Kjøres med: python3 scripts/generate_ebok_pdf.py          (norsk)
            python3 scripts/generate_ebok_pdf.py --lang en (engelsk, fra docs/ebook.en.md)
"""

import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
LANG = "en" if "--lang" in sys.argv and sys.argv[sys.argv.index("--lang") + 1] == "en" else "no"
MD_PATH = ROOT / "docs" / ("ebook.en.md" if LANG == "en" else "ebok.md")
OUT_PDF = ROOT / "docs" / (
    "10-everyday-things-you-can-do-with-ai.pdf" if LANG == "en" else "10-ting-nordmenn-kan-gjore-med-ai.pdf"
)
TMP_HTML = ROOT / "docs" / "_ebok_build.html"
PUBLIC_COPIES = (
    [ROOT / "public" / "ebook.pdf"]
    if LANG == "en"
    else [ROOT / "public" / "ebok.pdf", ROOT / "public" / "f" / "02dc103e1448" / "10-ting-nordmenn-kan-gjore-med-ai.pdf"]
)

TEXT = {
    "no": {
        "badge": "Gratis e-bok",
        "sub": "Konkrete eksempler på hvordan du kan bruke AI-agenter som ChatGPT og Claude i hverdagen, med ferdige forslag du kan lime rett inn.",
        "contents": "Innhold",
        "prompt": "Prompt:",
    },
    "en": {
        "badge": "Free e-book",
        "sub": "Practical examples of how to use AI agents such as ChatGPT and Claude in everyday life, with ready-made prompts you can paste straight in.",
        "contents": "Contents",
        "prompt": "Prompt:",
    },
}[LANG]

# Agentverden-logoen, hvit på det grønne omslaget.
LOGO = (
    '<svg viewBox="0 0 40 40" width="44" height="44" aria-hidden="true"><path d="M14 26.2C17 19.5 22 25 27.6 14" fill="none" '
    'stroke="var(--cover-ink)" stroke-width="2.8" stroke-linecap="round" stroke-dasharray="0.1 5.2"/><circle cx="8.5" cy="31.5" r="3.5" '
    'fill="none" stroke="var(--cover-ink)" stroke-width="2.7"/><circle cx="29.5" cy="11" r="8.5" fill="var(--cover-ink)"/><path d="M25.8 11.2l2.5 2.5 4.8-5" '
    'fill="none" stroke="var(--accent)" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
)


def parse_markdown(raw: str):
    blocks = raw.replace("\r\n", "\n").strip().split("\n\n")
    # ebok.ts splits on 2+ newlines; collapse 3+ back to blocks correctly
    blocks = re.split(r"\n{2,}", raw.replace("\r\n", "\n").strip())

    title = ""
    intro = []
    sections = []
    list_re = re.compile(r"^(#{3,}|[-*+>]\s|\d+\.\s|```|<)")
    for block in blocks:
        if list_re.match(block) or "](" in block or "`" in block:
            raise ValueError(f"docs/ebok.md: ustottet markdown: {block[:60]!r}")
        if block.startswith("# "):
            title = block[2:].strip()
        elif block.startswith("## "):
            sections.append({"heading": block[3:].strip(), "paragraphs": []})
        elif not sections:
            intro.append(block.replace("\n", " "))
        else:
            sections[-1]["paragraphs"].append(block.replace("\n", " "))
    if not title:
        raise ValueError("docs/ebok.md mangler # tittel")
    return title, intro, sections


def escape(text: str) -> str:
    return (
        text.replace("&", "&amp;")
        .replace("<", "&lt;")
        .replace(">", "&gt;")
    )


def render_inline(text: str) -> str:
    text = escape(text)
    text = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", text)
    return text


def render_paragraph(p: str) -> str:
    if p.strip().startswith("**Prompt:**"):
        inner = render_inline(p.strip()[len("**Prompt:**"):].strip())
        return f'<div class="prompt"><span class="prompt__label">{TEXT["prompt"]}</span><p>{inner}</p></div>'
    return f"<p>{render_inline(p)}</p>"


def build_html(title: str, intro: list[str], sections: list[dict]) -> str:
    toc_items = "".join(f"<li>{escape(s['heading'])}</li>" for s in sections)
    intro_html = "".join(f"<p>{render_inline(p)}</p>" for p in intro)
    sections_html = ""
    for s in sections:
        cls = "closing" if s is sections[-1] else "item"
        body = "".join(render_paragraph(p) for p in s["paragraphs"])
        sections_html += f'<section class="{cls}"><h2>{render_inline(s["heading"])}</h2>{body}</section>'

    return f"""<!doctype html>
<html lang="{LANG}">
<head>
<meta charset="utf-8">
<title>{escape(title)}</title>
<link href="https://fonts.googleapis.com/css2?family=Public+Sans:wght@400;600;700;800&display=swap" rel="stylesheet">
<style>
  :root {{
    --ink: oklch(24% .03 250); --ink-2: oklch(40% .025 250); --rule: oklch(88% .01 240);
    --paper-2: oklch(97.5% .008 230); --accent: oklch(50% .13 150); --accent-dark: oklch(40% .11 150);
    --cover-ink: oklch(100% 0 0); --paper: oklch(100% 0 0);
    --font: "Public Sans", Arial, Helvetica, sans-serif;
  }}
  @page {{ size: A4; margin: 22mm 20mm 22mm 20mm; }}
  @page cover {{ margin: 0; }}
  * {{ box-sizing: border-box; -webkit-print-color-adjust: exact; print-color-adjust: exact; }}
  html, body {{ margin: 0; background: var(--paper); }}
  body {{ font-family: var(--font); color: var(--ink-2); font-size: 11pt; line-height: 1.6; }}

  .cover {{ page: cover; break-after: page; height: 297mm; width: 210mm; background: var(--accent); color: var(--cover-ink);
    padding: 26mm 22mm; display: flex; flex-direction: column; }}
  .cover__top {{ display: flex; align-items: center; gap: 4mm; font-weight: 700; font-size: 14pt; }}
  .cover__badge {{ margin-top: auto; font-size: 11pt; font-weight: 600; }}
  .cover h1 {{ font-size: 40pt; line-height: 1.08; font-weight: 800; margin: 4mm 0 9mm; max-width: 160mm; color: var(--cover-ink); }}
  .cover__sub {{ font-size: 13pt; line-height: 1.5; max-width: 125mm; margin: 0 0 30mm; }}
  .cover__bottom {{ font-size: 10pt; border-top: 1px solid currentColor; padding-top: 4mm; }}

  .toc {{ break-after: page; }}
  .toc h2 {{ font-size: 18pt; color: var(--ink); margin: 0 0 5mm; font-weight: 800; }}
  .toc ol {{ list-style: none; padding: 0; margin: 0; }}
  .toc li {{ padding: 1.7mm 0; font-size: 10.5pt; border-bottom: 1px solid var(--rule); color: var(--ink); }}

  .intro p:first-child {{ font-size: 13pt; color: var(--ink); line-height: 1.5; }}
  p {{ margin: 0 0 4mm; }}
  .item, .closing {{ break-inside: avoid; margin-bottom: 9mm; }}
  h2 {{ color: var(--ink); font-size: 14pt; font-weight: 700; margin: 0 0 3mm; line-height: 1.3; }}
  .item h2 {{ padding-top: 4mm; border-top: 2px solid var(--accent); }}
  .prompt {{ background: var(--paper-2); border-left: 3px solid var(--accent); border-radius: 0 6px 6px 0; padding: 4mm 5mm; margin: 3mm 0 4mm; }}
  .prompt p {{ margin: 0; color: var(--ink); font-size: 10.5pt; }}
  .prompt__label {{ display: block; font-weight: 700; color: var(--accent-dark); font-size: 9.5pt; margin-bottom: 1mm; }}
  .closing {{ background: var(--accent); color: var(--cover-ink); border-radius: 8px; padding: 7mm; margin-top: 12mm; }}
  .closing h2 {{ color: var(--cover-ink); }}
  .closing p {{ margin: 0; }}
</style>
</head>
<body>
  <div class="cover">
    <div class="cover__top">{LOGO}Agentverden</div>
    <div class="cover__badge">{TEXT["badge"]}</div>
    <h1>{escape(title)}</h1>
    <p class="cover__sub">{TEXT["sub"]}</p>
    <div class="cover__bottom">agentverden.no</div>
  </div>
  <div class="toc"><h2>{TEXT["contents"]}</h2><ol>{toc_items}</ol></div>
  <div class="intro">{intro_html}</div>
  {sections_html}
</body>
</html>"""


def find_chrome() -> str:
    candidates = [
        "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
        shutil.which("google-chrome"),
        shutil.which("chromium"),
    ]
    for c in candidates:
        if c and Path(c).exists():
            return c
    raise RuntimeError("Fant ikke Chrome/Chromium for headless PDF-print")


def main():
    raw = MD_PATH.read_text(encoding="utf-8")
    title, intro, sections = parse_markdown(raw)
    html = build_html(title, intro, sections)
    TMP_HTML.write_text(html, encoding="utf-8")

    chrome = find_chrome()
    profile = tempfile.mkdtemp(prefix="ebok-chrome-")
    cmd = [
        chrome,
        "--headless=new",
        "--disable-gpu",
        "--no-pdf-header-footer",
        f"--print-to-pdf={OUT_PDF}",
        "--print-to-pdf-no-header",
        "--no-sandbox",
        f"--user-data-dir={profile}",
        f"file://{TMP_HTML}",
    ]
    result = subprocess.run(cmd, capture_output=True, text=True, timeout=60)
    TMP_HTML.unlink(missing_ok=True)
    shutil.rmtree(profile, ignore_errors=True)
    if result.returncode != 0 or not OUT_PDF.exists():
        print(result.stdout, file=sys.stderr)
        print(result.stderr, file=sys.stderr)
        raise RuntimeError("Chrome headless print-to-pdf feilet")
    print(f"OK: skrev {OUT_PDF} ({OUT_PDF.stat().st_size} bytes)")
    for copy in PUBLIC_COPIES:
        copy.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(OUT_PDF, copy)
        print(f"OK: kopierte til {copy.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
