# US halal places list: sources, rules, and gaps

Last updated 2026-12-07. Files: `us_halal_places.csv` and `us_halal_places.json` (same data, 1,302 rows). The scraper that rebuilds them is in `scraper/`, and it has its own README.

## The short version

There is no single official list of every halal-certified place in the US. Each certifier keeps its own list, and some keep none. This dataset combines the three best lists that can be collected legally. Coverage is heaviest in New York, Illinois, California, Texas and New Jersey, and many areas have few or no entries.

**Standard used:** zabiha, following Hanafi rulings. That means hand slaughter, the name of God said over each animal, and **no stunning at all** (not even "reversible" stunning).

| What the website shows (`display_label`) | Rows | Source |
|---|---|---|
| Likely zabiha (unconfirmed) | 598 | HMS, active certificate |
| Hand-slaughtered, may use reversible stunning (doubtful under Hanafi rules) | 318 | HFSAA |
| Claims zabiha certification (not verified) | 15 | NY registry |
| Halal claimed, zabiha not confirmed | 308 | NY registry |
| Not currently certified | 63 | HMS: revoked, suspended, cancelled, expired or not renewed |

No place is labelled fully "confirmed" yet. HMS only certifies hand-slaughtered meat, but it hasn't published an explicit rule against stunning. Haadi chose to show HMS places as "likely, unconfirmed" and not to email HMS for now.

## Correction on 2026-12-07

The first version of this list wrongly counted **52 HMS places as certified** when HMS had actually revoked, suspended, cancelled, expired or not renewed them. HMS shows these with a red stamp that the first collection missed. **15 of them lost certification for using machine-slaughtered or non-certified meat.** Another 11 places still appear on HMS's list, but their certificate expiry date has already passed. All 63 are now labelled "Not currently certified". `correction_report_2026-12-07.md` lists every change.

## Columns

- `zabiha`: `zabiha_certified`, `zabiha_claimed_unverified`, `not_confirmed_zabiha`, `certificate_not_active`, `revoked_machine_slaughter`, or `certificate_expired`.
- `hanafi_no_stun`: `likely_unconfirmed` (active HMS), `not_guaranteed_may_use_reversible_stun` (HFSAA), or `no_evidence`.
- `cert_status` / `cert_expires`: the status and expiry date HMS shows. HFSAA's public data has no dates.
- `zabiha_note`: cautions. These include **"[Butcher Dept Only]"**, which means only the butcher counter is certified, not the whole store. The HMS `products` list (inside `source`) shows which meats the certificate covers. A place certified for chicken may not be certified for beef.
- `basis`: how strong the certification evidence is. A NY registration is the business describing itself, which the state doesn't check.
- `also_listed_by`: the same street address appears in another source. This is a rough match.
- `source_url`: link each place to this page on the website, as credit and so users can verify it.

## Why HFSAA counts as doubtful under Hanafi rules

[HFSAA's standard](https://www.hfsaa.org/about) requires Muslim hand slaughter and the name of God said over each animal. However, it allows a reversible stun "where necessary", and nothing public says where that happens. A common Hanafi ruling ([Darul Iftaa Leicester](https://islamqa.org/hanafi/daruliftaa/7920/stunning-animals-before-slaughtering-them/)) is to avoid stunned meat when you can't check each animal. HFSAA could be upgraded if it confirms in writing that specific locations use no stunning.

## Each source's rules

- **HMS:** Terms only forbid "abusive" automated requests. The site says "All Rights Reserved". Plan: scrape politely once a month, credit HMS on the website, and link each place to its HMS page.
- **HFSAA:** Has an official API (hfsaa.mintlify.app). Its data policy allows reuse if you credit HFSAA, link each place's verification page, and keep the data no more than an hour old when it's shown live. For a monthly list, the safest approach is to link each HFSAA place to its verification page rather than presenting our copy as current.
- **NY State:** A public government record. It's self-reported.
- **Zabihah.com:** Not used. Its terms forbid scraping and redistribution.

## Gaps

- No public lists exist for New Jersey or Illinois. IFANCA, ISA and AHF certify products, not places.
- Shariah Board NY, Halal Food Council USA and ISWA publish no location lists that I could find.
- Halal Food Council USA openly allows stunning. ISWA, AHF, ISA and Halal Conformity Center publish no hand-slaughter rule.
- 133 NY rows have type `unknown`, because the type was guessed from the business name. Some HMS processors have no usable address.
