#!/usr/bin/env python3
"""Daglig vekst- og SEO-sporing for agentverden.no (Nettmannen-jobben 7afd31607a7a).

Gjør alt det mekaniske, så modellen bare gjør skrivearbeidet og rapporten:

  python3 scripts/growth_tracking.py start
      Lager en fersk worktree fra origin/main, teller ekte abonnenter i Brevo,
      sjekker SEO på ALLE sider i sitemap.xml, sender nye adresser til IndexNow
      og skriver dagens rad i daily-update/growth-log.json. Skriver ut en
      JSON-rapport (med "worktree"-stien) og en STATUS-linje.

  python3 scripts/growth_tracking.py publish --task "<oppgave>" --result "<resultat>" [--notes "<notat>"]
      Fører inn dagens skriveoppgave i dagens rad, committer de tillatte filene
      i daily-update/ og pusher som trygg fast-forward. Rydder worktree-en.

Regler: Brevo-nøkkelen leses fra Keychain og skrives aldri ut. Ingen force-push.
Tall fabrikeres aldri: kan noe ikke måles, blir feltet null med et ærlig notat.
"""
import argparse
import datetime as dt
import json
import os
import re
import subprocess
import sys
import urllib.error
import urllib.request

REPO = "/Users/lisem5/M6-import/projects/agentbruk"
WT = "/tmp/agentbruk-growth"
SITE = "https://agentverden.no"
INDEXNOW_KEY = "9b11587d4294a5ba24674f7a08ab3eb8"
LIST_NO, LIST_EN, LIST_REVIEW = 3, 4, 5
GOAL = 20
# Flere nye kontakter enn dette siden forrige kjøring regnes som mistenkelig
# (16.–20.12.2026 kom 281 bot-påmeldinger og jobben meldte feilaktig «målet nådd»).
SUSPICIOUS_JUMP = 10
ALLOWED = [
    "daily-update/growth-log.json",
    "daily-update/indexnow-submitted.json",
    "daily-update/sokeord.md",
    "daily-update/seo-forslag.md",
    "daily-update/sosialt",
]
ALLOWED_GLOB = re.compile(r"^daily-update/review-batch-\d{4}-\d{2}-\d{2}\.md$")
UA = {"User-Agent": "Mozilla/5.0 (agentverden-seo-sjekk)"}


def sh(*args, cwd=None):
    return subprocess.run(args, cwd=cwd, check=True, capture_output=True, text=True).stdout


def today():
    return dt.date.today().isoformat()


def http(url, data=None, headers=None, method=None, timeout=25):
    req = urllib.request.Request(url, data=data, headers={**UA, **(headers or {})}, method=method)
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            return r.status, r.read().decode("utf-8", "replace")
    except urllib.error.HTTPError as e:
        return e.code, ""


# ---------- Brevo ----------
def brevo_key():
    try:
        k = sh("security", "find-generic-password", "-a", "agentverden", "-s", "brevo-api-key", "-w").strip()
        return k or None
    except subprocess.CalledProcessError:
        return None


def brevo_contacts(key, list_id):
    out, offset = [], 0
    while True:
        st, body = http(
            f"https://api.brevo.com/v3/contacts/lists/{list_id}/contacts?limit=500&offset={offset}",
            headers={"api-key": key, "Accept": "application/json"},
        )
        if st != 200:
            raise RuntimeError(f"Brevo svarte {st} for liste {list_id}")
        batch = json.loads(body).get("contacts", [])
        out += batch
        if len(batch) < 500:
            return out
        offset += 500


def measure(prev_date):
    key = brevo_key()
    if not key:
        return {"error": "Brevo-nøkkel ikke tilgjengelig i Keychain, kunne ikke måle abonnenttall i dag"}
    try:
        no = [c for c in brevo_contacts(key, LIST_NO) if not c.get("emailBlacklisted")]
        en = [c for c in brevo_contacts(key, LIST_EN) if not c.get("emailBlacklisted")]
        try:
            parked = len(brevo_contacts(key, LIST_REVIEW))
        except RuntimeError:
            parked = None
    except RuntimeError as e:
        return {"error": str(e)}
    finally:
        key = None
    new_since = [c for c in no + en if prev_date and c.get("createdAt", "")[:10] > prev_date]
    return {
        "no": len(no),
        "en": len(en),
        "total": len(no) + len(en),
        "newSincePrevious": len(new_since),
        "parkedSuspicious": parked,
        "suspicious": len(new_since) > SUSPICIOUS_JUMP,
    }


# ---------- SEO ----------
def sitemap_urls():
    st, body = http(f"{SITE}/sitemap.xml")
    if st != 200:
        raise RuntimeError(f"sitemap.xml svarte {st}")
    return re.findall(r"<loc>([^<]+)</loc>", body)


def check_page(url, html):
    head = html.split("</head>")[0]
    problems = []
    canon = re.findall(r'<link rel="canonical" href="([^"]+)"', head)
    if canon != [url]:
        problems.append(f"canonical {canon or 'mangler'}")
    titles = re.findall(r"<title>(.*?)</title>", head, re.S)
    if len(titles) != 1 or not titles[0].strip():
        problems.append(f"{len(titles)} title")
    desc = re.findall(r'<meta name="description" content="([^"]*)"', head)
    if len(desc) != 1 or len(desc[0]) < 50:
        problems.append("description mangler eller er for kort")
    elif len(desc[0]) > 170:
        problems.append(f"description {len(desc[0])} tegn (blir kuttet i Google)")
    if re.search(r'name="robots" content="[^"]*noindex', head):
        problems.append("noindex, men står i sitemap")
    if 'property="og:image"' not in head:
        problems.append("og:image mangler")
    if len(re.findall(r"<h1[\s>]", html)) != 1:
        problems.append("ikke nøyaktig én h1")
    langs = set(re.findall(r'hreflang="([^"]+)"', head, re.I))
    is_bilingual = "/en/" in url or 'hrefLang="en"' in head
    if is_bilingual and not {"nb", "en", "x-default"} <= langs:
        problems.append(f"hreflang ufullstendig {sorted(langs)}")
    types = []
    for raw in re.findall(r'<script type="application/ld\+json">(.*?)</script>', html, re.S):
        try:
            j = json.loads(raw)
            types += [g.get("@type") for g in j["@graph"]] if "@graph" in j else [j.get("@type")]
        except (json.JSONDecodeError, TypeError):
            problems.append("ugyldig JSON-LD")
    if "/bruk/" in url:
        for t in ("Article", "BreadcrumbList"):
            if t not in types:
                problems.append(f"JSON-LD {t} mangler")
    return problems


def seo_checks():
    res = {"robots": [], "pages": 0, "problems": {}, "broken": []}
    st, robots = http(f"{SITE}/robots.txt")
    if st != 200:
        res["robots"].append(f"robots.txt svarte {st}")
    else:
        if f"Sitemap: {SITE}/sitemap.xml" not in robots:
            res["robots"].append("robots.txt peker ikke til sitemap.xml")
        if re.search(r"^Disallow:\s*/\s*$", robots, re.M):
            res["robots"].append("robots.txt blokkerer hele nettstedet")
    urls = sitemap_urls()
    res["sitemapUrls"] = len(urls)
    res["sitemapEn"] = sum("/en/" in u for u in urls)
    for u in urls:
        st, html = http(u)
        if st != 200:
            res["broken"].append(f"{st} {u}")
            continue
        res["pages"] += 1
        p = check_page(u, html)
        if p:
            res["problems"][u] = p
    return res, urls


def indexnow(urls, wt):
    path = os.path.join(wt, "daily-update/indexnow-submitted.json")
    data = json.load(open(path)) if os.path.exists(path) else {"urls": []}
    done = set(data["urls"])
    new = [u for u in urls if u not in done]
    if not new:
        return {"sent": 0, "status": "ingen nye sider å sende"}
    payload = {
        "host": "agentverden.no",
        "key": INDEXNOW_KEY,
        "keyLocation": f"{SITE}/{INDEXNOW_KEY}.txt",
        "urlList": new[:10000],
    }
    st, _ = http(
        "https://api.indexnow.org/indexnow",
        data=json.dumps(payload).encode(),
        headers={"Content-Type": "application/json; charset=utf-8"},
        method="POST",
    )
    if st in (200, 202):
        data["urls"] += new
        json.dump(data, open(path, "w"), ensure_ascii=False, indent=2)
        return {"sent": len(new), "status": st}
    return {"sent": 0, "status": f"IndexNow svarte {st}, prøver igjen i morgen"}


# ---------- kommandoer ----------
def start():
    sh("git", "-C", REPO, "fetch", "-q", "origin")
    subprocess.run(["git", "-C", REPO, "worktree", "remove", "--force", WT], capture_output=True)
    sh("git", "-C", REPO, "worktree", "prune")
    sh("git", "-C", REPO, "worktree", "add", "-q", "--detach", WT, "origin/main")

    log_path = os.path.join(WT, "daily-update/growth-log.json")
    log = json.load(open(log_path)) if os.path.exists(log_path) else {"runs": []}
    runs = [r for r in log["runs"] if r.get("date") != today()]
    prev = next((r for r in reversed(runs) if isinstance(r.get("subscriberCount"), int)), None)

    m = measure(prev["date"] if prev else None)
    seo, urls = seo_checks()
    inx = indexnow(urls, WT)

    notes = []
    count = None
    if "error" in m:
        notes.append(m["error"])
    else:
        count = m["total"]
        if m["suspicious"]:
            notes.append(
                f"{m['newSincePrevious']} nye kontakter siden forrige kjøring er et mistenkelig hopp; "
                "sjekk i Brevo før det regnes som ekte vekst"
            )
    prev_count = prev["subscriberCount"] if prev else 0
    row = {
        "date": today(),
        "subscriberCount": count,
        "subscribersNo": m.get("no"),
        "subscribersEn": m.get("en"),
        "parkedSuspicious": m.get("parkedSuspicious"),
        "deltaSinceYesterday": (count - prev_count) if count is not None else None,
        "deltaSinceStart": count,
        "seoChecks": {
            "pagesChecked": seo["pages"],
            "sitemapUrls": seo["sitemapUrls"],
            "broken": len(seo["broken"]),
            "pagesWithProblems": len(seo["problems"]),
            "robots": seo["robots"] or "OK",
            "indexNow": inx,
        },
        "seoTaskToday": None,
        "seoTaskResult": None,
        "notes": "; ".join(notes),
    }
    log["runs"] = runs + [row]
    json.dump(log, open(log_path, "w"), ensure_ascii=False, indent=2)

    goal = bool(count is not None and count >= GOAL and not m.get("suspicious"))
    report = {
        "worktree": WT,
        "subscribers": m,
        "goalReached": goal,
        "seo": {**seo, "problems": dict(list(seo["problems"].items())[:15])},
        "indexNow": inx,
        "recentTasks": [r.get("seoTaskToday") for r in runs[-7:]],
        "weekdayIsMonday": dt.date.today().weekday() == 0,
    }
    print(json.dumps(report, ensure_ascii=False, indent=1))
    issues = len(seo["broken"]) + len(seo["problems"]) + len(seo["robots"])
    print(
        f"STATUS: MÅLT – abonnenter {count if count is not None else 'ukjent'}"
        f"{' (MISTENKELIG HOPP)' if m.get('suspicious') else ''}, "
        f"{seo['pages']} sider sjekket, {issues} SEO-avvik, IndexNow {inx['sent']} nye"
    )


def publish(task, result, notes):
    if not os.path.isdir(WT):
        sys.exit("STATUS: FEILET – worktree mangler, kjør start først")
    log_path = os.path.join(WT, "daily-update/growth-log.json")
    log = json.load(open(log_path))
    row = next((r for r in log["runs"] if r.get("date") == today()), None)
    if not row:
        sys.exit("STATUS: FEILET – dagens rad mangler, kjør start først")
    row["seoTaskToday"], row["seoTaskResult"] = task, result
    if notes:
        row["notes"] = "; ".join(x for x in (row.get("notes"), notes) if x)
    json.dump(log, open(log_path, "w"), ensure_ascii=False, indent=2)

    changed = sh("git", "status", "--porcelain", "-uall", cwd=WT).splitlines()
    files = [l[3:] for l in changed]
    stray = [f for f in files if not (any(f == a or f.startswith(a + "/") for a in ALLOWED) or ALLOWED_GLOB.match(f))]
    if stray:
        sys.exit(f"STATUS: FEILET – filer utenfor det tillatte er endret, pushet IKKE: {stray}")
    sh("git", "add", "-A", *[f for f in files], cwd=WT)
    count = row.get("subscriberCount")
    sh("git", "commit", "-q", "-m", f"Vekst-sporing {today()}: {count if count is not None else 'ukjent'} abonnenter, {task}", cwd=WT)
    sh("git", "fetch", "-q", "origin", "main", cwd=WT)
    if subprocess.run(["git", "merge-base", "--is-ancestor", "origin/main", "HEAD"], cwd=WT).returncode != 0:
        sh("git", "rebase", "-q", "origin/main", cwd=WT)
    sh("git", "push", "-q", "origin", "HEAD:main", cwd=WT)
    commit = sh("git", "rev-parse", "--short", "HEAD", cwd=WT).strip()
    subprocess.run(["git", "-C", REPO, "worktree", "remove", "--force", WT], capture_output=True)
    sh("git", "-C", REPO, "worktree", "prune")
    sh("git", "-C", REPO, "fetch", "-q", "origin")
    print(f"STATUS: LYKTES – commit {commit} pushet til main")


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    sub = ap.add_subparsers(dest="cmd", required=True)
    sub.add_parser("start")
    p = sub.add_parser("publish")
    p.add_argument("--task", required=True)
    p.add_argument("--result", required=True)
    p.add_argument("--notes", default="")
    a = ap.parse_args()
    try:
        start() if a.cmd == "start" else publish(a.task, a.result, a.notes)
    except subprocess.CalledProcessError as e:
        sys.exit(f"STATUS: FEILET – {' '.join(e.cmd[:4])}: {(e.stderr or '').strip()[:300]}")
    except Exception as e:  # noqa: BLE001
        sys.exit(f"STATUS: FEILET – {e}")
