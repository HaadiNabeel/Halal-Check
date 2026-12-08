#!/usr/bin/env python3
"""
Halal Check: US halal places scraper.

Collects halal-certified places from three public sources and writes
us_halal_places.csv / .json with zabiha + Hanafi (no-stunning) tags,
plus a change report comparing against the previous run.

Sources (and the rules we follow for each):
  * HMS (hmsusa.org/certified-listing): one normal page load in a real
    browser. Their terms forbid "abusive automated requests", so we load
    the page once, never call their /api/ (blocked in robots.txt), and
    never run more than once a day.
  * HFSAA: if HFSAA_API_KEY is set we use their official API (preferred:
    their data policy allows reuse with attribution + verification links).
    Otherwise we read their public store locator once.
  * NY State Dept. of Agriculture halal registrations: a public
    government page, one load.
  * Zabihah.com is deliberately NOT scraped (its terms forbid it).

Usage:
  pip install -r requirements.txt
  python -m playwright install chromium
  python scrape_halal_places.py --out ../            # writes into the parent folder
  HFSAA_API_KEY=hfsaa_test_... python scrape_halal_places.py --out ../
"""
import argparse, csv, datetime as dt, json, os, re, sys, time, urllib.request, urllib.parse

HMS_URL = "https://hmsusa.org/certified-listing"
HFSAA_LOCATOR_URL = "https://hfsaa-public-locator.developer-907.workers.dev/"
HFSAA_API_TEST = "https://hfsaa-public-api-staging.idris-ocasio.workers.dev"
HFSAA_API_LIVE = "https://hfsaa-public-api.idris-ocasio.workers.dev"
NY_URL = "https://apps.agriculture.ny.gov/FS/halal-establishment-registrations.html"

FIELDS = ["name", "type", "street", "city", "state", "zip", "phone", "certifier",
          "certifier_as_written", "basis", "cert_status", "cert_expires", "all_meat_halal",
          "exclusively_halal", "source", "source_url", "date_checked", "also_listed_by",
          "zabiha", "zabiha_note", "hanafi_no_stun", "display_label"]

STATES = set("AL AK AZ AR CA CO CT DE DC FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT "
             "NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY PR".split())
STATE_NAMES = {"NEW YORK": "NY", "ILLINOIS": "IL", "CALIFORNIA": "CA", "TEXAS": "TX",
               "PENNSYLVANIA": "PA", "ARIZONA": "AZ", "GEORGIA": "GA", "WASHINGTON": "WA",
               "FLORIDA": "FL", "NEW JERSEY": "NJ", "MICHIGAN": "MI", "MARYLAND": "MD",
               "VIRGINIA": "VA", "OHIO": "OH", "MASSACHUSETTS": "MA", "WISCONSIN": "WI"}

# --------------------------------------------------------------------------
# Browser extraction (JavaScript that runs inside each page)
# --------------------------------------------------------------------------
HMS_JS = r"""
() => {
  // Each place is a card. Active certificates have no stamp; revoked / expired /
  // suspended / cancelled / not renewed places carry a red "stamp" with a reason.
  const out = [];
  for (const b of document.querySelectorAll('div.border.position-relative.mb-3')) {
    const a = b.querySelector('a[href*="certified-detail"]'); if (!a) continue;
    const t = b.innerText;
    const g = re => ((t.match(re) || [])[1] || '').trim();
    const stamp = b.querySelector('.stamp');
    const reason = stamp && stamp.querySelector('small') ? stamp.querySelector('small').innerText.trim() : '';
    out.push({slug: a.getAttribute('href').replace('/certified-detail/', ''),
      cat: (b.querySelector('.vertical-text') || {}).innerText || '',
      name: (b.querySelector('h5') || {}).innerText || '',
      addr: (b.querySelector('h6') || {}).innerText || '',
      phone: g(/Phone #\.\s*([^\n]*)/), expires: g(/Expire at ([^\n]*)/),
      products: [...b.querySelectorAll('.badge')].map(x => x.innerText.trim()).join(' '),
      status: stamp ? stamp.innerText.replace(reason, '').trim() : 'CERTIFIED',
      reason: reason});
  }
  return out;
}
"""

NY_JS = r"""
() => [...document.querySelectorAll('table tr')].slice(1)
  .map(tr => [...tr.cells].map(c => c.innerText.trim().replace(/\s+/g, ' ')))
  .filter(r => r.length > 16)
  .map(r => ({name: r[0], street: r[1], city: r[2], state: r[3], zip: r[4], phone: r[5],
              certifier: r[7], all_meat: r[14], exclusive: r[16]}))
"""

HFSAA_LOCATOR_JS = r"""
() => {
  const t = document.body.innerText;
  const i = t.indexOf('Enable Location to Sort by Distance');
  const body = i >= 0 ? t.slice(i + 36) : t;
  return body.split(/\nDirections\n(?:Call\n)?(?:Order\n)?/)
    .map(b => b.trim().split('\n').map(s => s.trim()).filter(Boolean))
    .filter(b => b.length >= 2)
    .map(b => ({name: b[0], addr: b[b.length - 1],
                cuisine: (b[1] && /^[A-Z][A-Z \-&\/]+$/.test(b[1])) ? b[1] : ''}))
    .filter(x => !/^(Map|Load more)/.test(x.name));
}
"""


def fetch_with_browser(log):
    from playwright.sync_api import sync_playwright
    data = {}
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page(user_agent="Mozilla/5.0 (HalalCheck monthly directory check)")

        log("HMS: loading certified listing (one page load)...")
        page.goto(HMS_URL, wait_until="networkidle", timeout=120_000)
        page.wait_for_selector('a[href*="certified-detail"]', timeout=60_000)
        data["hms"] = page.evaluate(HMS_JS)
        total = page.evaluate(r"(document.body.innerText.match(/of (\d+)\s*\n/) || [])[1] || ''")
        log(f"  got {len(data['hms'])} HMS cards (site says {total or '?'})")
        time.sleep(3)

        log("NY: loading state registrations (one page load)...")
        page.goto(NY_URL, wait_until="networkidle", timeout=120_000)
        page.wait_for_selector("table tr", timeout=60_000)
        data["ny"] = page.evaluate(NY_JS)
        log(f"  got {len(data['ny'])} NY rows")
        time.sleep(3)

        if not os.environ.get("HFSAA_API_KEY"):
            log("HFSAA: no API key set, reading the public locator...")
            page.goto(HFSAA_LOCATOR_URL, wait_until="networkidle", timeout=120_000)
            page.wait_for_selector("text=Directions", timeout=60_000)
            for _ in range(40):  # click "Load more stores" slowly until it disappears
                btn = page.locator("text=Load more stores")
                if btn.count() == 0:
                    break
                btn.first.click()
                time.sleep(1.5)
            data["hfsaa_locator"] = page.evaluate(HFSAA_LOCATOR_JS)
            log(f"  got {len(data['hfsaa_locator'])} HFSAA stores")
        browser.close()
    return data


def fetch_hfsaa_api(log):
    key = os.environ["HFSAA_API_KEY"]
    base = os.environ.get("HFSAA_API_BASE") or (HFSAA_API_LIVE if key.startswith("hfsaa_live_") else HFSAA_API_TEST)
    out, cursor = [], None
    log(f"HFSAA: using official API at {base}")
    while True:
        q = {"limit": 100}
        if cursor:
            q["cursor"] = cursor
        req = urllib.request.Request(f"{base}/v1/locations?{urllib.parse.urlencode(q)}",
                                     headers={"Authorization": f"Bearer {key}", "Accept": "application/json"})
        with urllib.request.urlopen(req, timeout=60) as r:
            j = json.load(r)
        out += j.get("data", [])
        cursor = (j.get("pagination") or {}).get("next_cursor")
        if not cursor:
            break
        time.sleep(1)
    log(f"  got {len(out)} HFSAA locations from the API")
    return out


# --------------------------------------------------------------------------
# Cleaning + tagging (same rules as the original dataset)
# --------------------------------------------------------------------------
def split_addr(a):
    a = re.sub(r",\s*(USA|United States)$", "", (a or "").strip())
    m = re.match(r"^(.*?),\s*([^,]+?),?\s+([A-Z]{2})\s*[-–]?\s*,?\s*(\d{5})?(?:-\d{4})?$", a)
    if m:
        return m.group(1), m.group(2), m.group(3), m.group(4) or ""
    m = re.match(r"^(.*?),?\s*([^,]+),\s*([A-Z]{2})$", a)
    if m:
        return m.group(1), m.group(2), m.group(3), ""
    for k, v in STATE_NAMES.items():
        if re.search(k + r"\s*,?\s*(\d{5})?$", a.upper()):
            return a, "", v, ""
    m = re.search(r"\b([A-Z]{2})\s*[-–]?\s*(\d{5})\b", a)
    if m:
        return a, "", m.group(1), m.group(2)
    return a, "", "", ""


KNOWN_CERTIFIERS = [
    (r"\bHMS\b|halal monitoring|monitoring serv", "Halal Monitoring Services (HMS)"),
    (r"shariah? board|sbny|shari.?a board", "Shariah Board of New York (SBNY)"),
    (r"\bhfsaa?\b|halal food standards", "HFSAA"),
    (r"ifanca|islamic food (and|&) nutrition", "IFANCA"),
    (r"halal food council", "Halal Food Council USA"),
    (r"american halal foundation|\bAHF\b", "American Halal Foundation"),
    (r"islamic services of america|\bISA\b", "Islamic Services of America"),
    (r"halal conformity", "Halal Conformity Center"),
    (r"iswa", "ISWA Halal Certification"),
    (r"halal trans\w* of omaha", "Halal Transactions of Omaha (HTO)"),
    (r"islamic circle|\bICNA\b", "ICNA"),
    (r"majlis|council|board|foundation|society|association|islamic center|masjid|mosque|institute|federation",
     "(other organization: see raw)"),
]
SUPPLIERS = r"restau?rant depot|sysco|jennie|mountaire|performance|preformance|wholesale|meatpacking|poultry|abattoir|slaughter|farm"
ZABIHA_CERTIFIERS = {"Halal Monitoring Services (HMS)", "HFSAA", "Shariah Board of New York (SBNY)"}


def classify_certifier(raw, name):
    raw = (raw or "").strip()
    if not raw or raw.lower() in ("blank", "n/a", "na", "none"):
        return "", "self_declared_no_certifier"
    for pat, label in KNOWN_CERTIFIERS:
        if re.search(pat, raw, re.I):
            if label.startswith("("):
                return label, "claims_other_org_unverified"
            return label, "claims_named_body_unverified"
    if raw.lower()[:12] == name.lower()[:12]:
        return "", "self_certified"
    if re.search(SUPPLIERS, raw, re.I):
        return "", "names_supplier_not_certifier"
    return "", "individual_or_unknown_certifier"


def guess_type(n):
    n = n.lower()
    if re.search(r"butcher|meat|poultry|slaughter|abattoir", n): return "butcher/meat market"
    if re.search(r"market|grocer|bazaa?r|supermarket|mart|foods? (inc|corp|llc)|store|deli", n): return "grocery/market"
    if re.search(r"restaurant|grill|kitchen|cafe|pizza|kabab|kebab|burger|chicken|diner|bistro|biryani|gyro|shawarma|halal food|tandoor|curry|wings|cuisine", n): return "restaurant"
    return "unknown"


HMS_TYPES = {"restaurants": "restaurant", "retail store": "grocery/market", "slaughter house": "slaughterhouse",
             "processors": "processor", "distributor": "distributor", "caterers": "caterer", "misc": "other",
             "further processor": "processor"}
HFSAA_TYPES = {"restaurant": "restaurant", "meat_market": "butcher dept of grocery (butcher counter only)",
               "dining_hall": "dining hall"}


def build_rows(data, today):
    rows = []
    for r in data.get("ny", []):
        label, basis = classify_certifier(r["certifier"], r["name"])
        st = r["state"].upper()
        rows.append(dict(name=r["name"], type=guess_type(r["name"]), street=r["street"], city=r["city"],
                         state=STATE_NAMES.get(st, st), zip=r["zip"], phone="" if r["phone"] == "Blank" else r["phone"],
                         certifier=label, certifier_as_written=r["certifier"], basis=basis, cert_status="", cert_expires="",
                         all_meat_halal="yes" if r["all_meat"].startswith("Only") else ("no" if r["all_meat"] else ""),
                         exclusively_halal="yes" if "DO exclusively" in r["exclusive"] else ("no" if "NOT" in r["exclusive"] else ""),
                         source="NY Dept of Agriculture & Markets halal registrations", source_url=NY_URL, date_checked=today))
    for r in data.get("hms", []):
        street, city, st, zp = split_addr(r["addr"])
        if st not in STATES:
            if re.search(r"Canada|, (ON|NS|QC|BC|AB)\b", r["addr"]):
                continue
            st = ""
        status = (r.get("status") or "CERTIFIED").upper()
        reason = r.get("reason", "")
        rows.append(dict(name=r["name"].strip(), type=HMS_TYPES.get(r["cat"].strip().lower(), r["cat"].strip().lower()),
                         street=street, city=city, state=st, zip=zp,
                         phone="" if set(r["phone"]) <= set("0") else r["phone"],
                         certifier="Halal Monitoring Services (HMS)", certifier_as_written="HMS",
                         basis="certified_named_body" if status == "CERTIFIED" else "certificate_not_active",
                         cert_status=status.lower(), cert_expires=r["expires"], all_meat_halal="", exclusively_halal="",
                         source=f"HMS certified listing (products: {r['products']})" + (f" [{status}: {reason}]" if reason else ""),
                         source_url="https://hmsusa.org/certified-detail/" + r["slug"], date_checked=today))
    for r in data.get("hfsaa_api", []):
        status = (r.get("certification_status") or "").lower()
        rows.append(dict(name=r["name"], type=HFSAA_TYPES.get(r.get("type"), r.get("type", "")),
                         street=r.get("address") or "", city=r.get("city") or "", state=r.get("state") or "",
                         zip=r.get("zip_code") or "", phone="", certifier="HFSAA", certifier_as_written="HFSAA",
                         basis="certified_named_body" if status == "certified" else "certificate_not_active",
                         cert_status=status, cert_expires="", all_meat_halal="", exclusively_halal="",
                         source="HFSAA official API" + (f" ({r['cuisine_type']})" if r.get("cuisine_type") else ""),
                         source_url=r["verification_url"], date_checked=today))
    for r in data.get("hfsaa_locator", []):
        street, city, st, zp = split_addr(r["addr"])
        t = ("butcher dept of grocery (butcher counter only)" if re.search(r"butcher dept", r["name"], re.I)
             else "dining hall" if r["name"].startswith("NYU") else "restaurant")
        rows.append(dict(name=r["name"], type=t, street=street, city=city, state=st, zip=zp, phone="",
                         certifier="HFSAA", certifier_as_written="HFSAA", basis="certified_named_body",
                         cert_status="certified", cert_expires="", all_meat_halal="", exclusively_halal="",
                         source="HFSAA public store locator" + (f" ({r['cuisine'].title()})" if r["cuisine"] else ""),
                         source_url=HFSAA_LOCATOR_URL, date_checked=today))
    tag(rows, today)
    for x in rows:
        x["display_label"] = display_label(x)
    return rows


def src_of(x):
    return "HMS" if x["source"].startswith("HMS") else "HFSAA" if x["source"].startswith("HFSAA") else "NY registry"


def addr_key(x):
    m = re.match(r"\s*(\d+[-\d]*)", x["street"] or "")
    return (m.group(1), x["zip"] or x["city"].lower()) if m else None


def tag(rows, today):
    seen = {}
    for x in rows:
        k = addr_key(x)
        if k:
            seen.setdefault(k, set()).add(src_of(x))
    for x in rows:
        k = addr_key(x)
        x["also_listed_by"] = ";".join(sorted(seen.get(k, set()) - {src_of(x)})) if k else ""
        s, active = src_of(x), x["basis"] == "certified_named_body"
        if s in ("HMS", "HFSAA"):
            x["zabiha"] = "zabiha_certified" if active else "certificate_not_active"
            if not active and "machine" in x["source"].lower():
                x["zabiha"] = "revoked_machine_slaughter"
        elif x["certifier"] in ZABIHA_CERTIFIERS:
            x["zabiha"] = "zabiha_claimed_unverified"
        else:
            x["zabiha"] = "not_confirmed_zabiha"
        note = {"HMS": "HMS certifies hand-slaughtered meat only; check products for which meats are covered",
                "HFSAA": "HFSAA requires Muslim hand slaughter with tasmiya on each animal; allows reversible stunning only where necessary"}.get(s, "")
        if "butcher dept" in x["name"].lower() or "butcher counter" in x["type"]:
            note += "; only the butcher counter is certified, not the rest of the store"
        if x["zabiha"] == "zabiha_claimed_unverified":
            note = "Business names a zabiha certifier on its NY form; not confirmed on the certifier's own list"
        if x["certifier"] == "Halal Food Council USA":
            note = "Halal Food Council USA allows stunning and publishes no hand-slaughter requirement"
        x["zabiha_note"] = note
        x["hanafi_no_stun"] = ("likely_unconfirmed" if s == "HMS" and active else
                               "not_guaranteed_may_use_reversible_stun" if s == "HFSAA" and active else
                               "no_evidence")
        # HMS shows expiry dates: flag ones already past
        if x["cert_expires"]:
            try:
                if dt.datetime.strptime(x["cert_expires"], "%b %d, %Y").date() < today_date(today):
                    x["zabiha"] = "certificate_expired"; x["hanafi_no_stun"] = "no_evidence"
            except ValueError:
                pass


LABELS = {
    "likely_unconfirmed": "Likely zabiha (unconfirmed)",
    "not_guaranteed_may_use_reversible_stun": "Hand-slaughtered, may use reversible stunning (doubtful under Hanafi rules)",
}


def display_label(x):
    """Short text the website can show next to a place."""
    if x["zabiha"] in ("certificate_not_active", "revoked_machine_slaughter", "certificate_expired"):
        return "Not currently certified"
    if x["zabiha"] == "zabiha_claimed_unverified":
        return "Claims zabiha certification (not verified)"
    if x["zabiha"] == "not_confirmed_zabiha":
        return "Halal claimed, zabiha not confirmed"
    return LABELS.get(x["hanafi_no_stun"], "Halal claimed, zabiha not confirmed")


def today_date(s):
    return dt.date.fromisoformat(s)


# --------------------------------------------------------------------------
# Change report
# --------------------------------------------------------------------------
def ident(x):
    k = addr_key(x)
    return (src_of(x), re.sub(r"\W+", "", x["name"].lower()), k or (x["street"].lower(),))


WATCH = ["cert_status", "cert_expires", "zabiha", "hanafi_no_stun", "street", "city", "state", "basis", "certifier"]


def change_report(old, new, today):
    o = {ident(x): x for x in old}
    n = {ident(x): x for x in new}
    added = [n[k] for k in n.keys() - o.keys()]
    dropped = [o[k] for k in o.keys() - n.keys()]
    changed = []
    for k in n.keys() & o.keys():
        diffs = [(f, o[k].get(f, ""), n[k].get(f, "")) for f in WATCH if (o[k].get(f, "") or "") != (n[k].get(f, "") or "")]
        if diffs:
            changed.append((n[k], diffs))
    soon = []
    for x in new:
        try:
            d = dt.datetime.strptime(x["cert_expires"], "%b %d, %Y").date()
            if 0 <= (d - today_date(today)).days <= 31:
                soon.append((x, d))
        except (ValueError, KeyError):
            pass
    line = lambda x: f"- {x['name']} ({x['city'] or '?'}, {x['state'] or '?'}) [{src_of(x)}]"
    md = [f"# Halal places change report, {today}", "",
          f"Previous run: {len(old)} places. This run: {len(new)} places.", "",
          f"## Dropped ({len(dropped)}): no longer on the source list. Treat as NOT certified until checked", ""]
    md += [line(x) for x in sorted(dropped, key=lambda x: (src_of(x), x["name"]))] or ["(none)"]
    md += ["", f"## Added ({len(added)})", ""]
    md += [line(x) for x in sorted(added, key=lambda x: (src_of(x), x["name"]))] or ["(none)"]
    md += ["", f"## Changed ({len(changed)})", ""]
    md += [line(x) + ": " + "; ".join(f"{f}: '{a}' -> '{b}'" for f, a, b in d) for x, d in changed] or ["(none)"]
    md += ["", f"## Certificates expiring in the next 31 days ({len(soon)})", ""]
    if len(soon) > 40:  # many HMS certificates renew on Dec 31, so summarise by date
        by_date = {}
        for x, d in soon:
            by_date.setdefault(d, []).append(x)
        md += [f"- {d}: {len(xs)} places (for example {', '.join(x['name'] for x in xs[:3])})" for d, xs in sorted(by_date.items())]
        md += ["", "These are usually routine yearly renewals. Next month's run will show which ones were not renewed."]
    else:
        md += [line(x) + f": expires {d}" for x, d in sorted(soon, key=lambda t: t[1])] or ["(none)"]
    return "\n".join(md) + "\n", dict(added=len(added), dropped=len(dropped), changed=len(changed), expiring=len(soon))


# --------------------------------------------------------------------------
def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--out", default=".", help="folder for us_halal_places.csv/.json and the report")
    ap.add_argument("--min-ratio", type=float, default=0.7,
                    help="refuse to overwrite if a source returns fewer than this share of last run's rows")
    a = ap.parse_args()
    log = lambda m: print(m, flush=True)
    today = dt.date.today().isoformat()
    os.makedirs(a.out, exist_ok=True)
    csv_path = os.path.join(a.out, "us_halal_places.csv")
    old = list(csv.DictReader(open(csv_path, encoding="utf-8"))) if os.path.exists(csv_path) else []

    data = fetch_with_browser(log)
    if os.environ.get("HFSAA_API_KEY"):
        data["hfsaa_api"] = fetch_hfsaa_api(log)
    new = build_rows(data, today)

    # Safety check: if a site changed its layout and we suddenly get far fewer rows,
    # don't overwrite good data with a broken scrape.
    for s in ("HMS", "HFSAA", "NY registry"):
        before = sum(1 for x in old if src_of(x) == s)
        after = sum(1 for x in new if src_of(x) == s)
        if before and after < before * a.min_ratio:
            log(f"STOP: {s} returned {after} rows vs {before} last time. The site layout may have changed. Nothing was overwritten.")
            sys.exit(2)

    report, counts = change_report(old, new, today)
    if old:
        os.makedirs(os.path.join(a.out, "history"), exist_ok=True)
        os.replace(csv_path, os.path.join(a.out, "history", f"us_halal_places_{today}_before.csv"))
    with open(csv_path, "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, FIELDS, extrasaction="ignore"); w.writeheader(); w.writerows(new)
    json.dump(new, open(os.path.join(a.out, "us_halal_places.json"), "w", encoding="utf-8"), indent=1, ensure_ascii=False)
    rp = os.path.join(a.out, f"change_report_{today}.md")
    open(rp, "w", encoding="utf-8").write(report)
    log(f"Done: {len(new)} places. Added {counts['added']}, dropped {counts['dropped']}, "
        f"changed {counts['changed']}, expiring soon {counts['expiring']}. Report: {rp}")


if __name__ == "__main__":
    main()
