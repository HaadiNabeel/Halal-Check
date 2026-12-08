# Halal places scraper: plain-language guide

## What it does

`scrape_halal_places.py` visits three public lists of US halal places. It builds `us_halal_places.csv` and `us_halal_places.json` for the website, then writes a **change report** that compares the new list with the one from last time.

| Source | How it's read | Why that way |
|---|---|---|
| HMS (hmsusa.org) | One normal page load in a hidden Chrome browser | Their terms only forbid "abusive" automated requests. One visit a month is polite. We never touch their private `/api/` addresses (robots.txt blocks them). |
| HFSAA | Their **official API** if you set `HFSAA_API_KEY`. Otherwise their public store locator, clicking "Load more" slowly | The API is the approved way, and its data policy allows reuse with credit and links. |
| NY State registrations | One page load | Public government page. |
| Zabihah.com | **Not used** | Its terms forbid scraping and copying. |

## Safety features

- **Revoked and expired places are caught.** HMS keeps revoked, suspended, cancelled, expired and "not renewed" places on its list, marked with a red stamp and a reason, such as "Usage of machine slaughter". The scraper reads that stamp, and those places are labelled "Not currently certified".
- **It won't overwrite good data with a broken scrape.** If any source suddenly returns less than 70% of last month's rows (for example because the site was redesigned), it stops and changes nothing.
- **Old copies are kept.** Each run moves the previous CSV into `history/` before writing the new one.

## Labels the website should show (`display_label` column)

| Label | Meaning |
|---|---|
| Likely zabiha (unconfirmed) | Active HMS certificate. HMS only certifies hand-slaughtered meat, but it hasn't published an explicit no-stunning rule. |
| Hand-slaughtered, may use reversible stunning (doubtful under Hanafi rules) | Active HFSAA certificate. |
| Claims zabiha certification (not verified) | A NY business named HMS, HFSAA or Shariah Board NY on its state form, but the certifier's own list doesn't show it. |
| Halal claimed, zabiha not confirmed | Every other NY registration. |
| Not currently certified | Revoked, suspended, cancelled, expired or not renewed. |

The website needs a **sources and credits** section that names HMS, HFSAA and NY State. Each place should link to its `source_url`: the HMS listing page, or HFSAA's verification page when you use their API.

## Running it yourself

You need Python 3.10 or newer.

```
cd scraper
pip install -r requirements.txt
python -m playwright install chromium
python scrape_halal_places.py --out ..
```

It takes about two minutes. Afterwards, open `../change_report_<date>.md` to see what changed.

Once you have an HFSAA key (apply at hfsaa.mintlify.app; a test key is free):

```
HFSAA_API_KEY=hfsaa_test_xxx python scrape_halal_places.py --out ..
```

Never put the key in the website's code or commit it to GitHub. Keep it as a secret.

## Testing status (honest)

- I tested the page-reading code (the JavaScript snippets) live on HMS and HFSAA, and the cleaning, tagging and change-report code against real data.
- I could **not** run the whole script end to end in my cloud workspace, because its network blocks these websites. The first real run will happen on your computer or on GitHub.
- The HFSAA API part is written from HFSAA's documentation but is untested until you have a key.

## Monthly automation

`.github/workflows/monthly-halal-places.yml` runs on GitHub's servers at 9:17 AM New York time on the 1st of every month. You can also start it by hand: open the **Actions** tab, choose "Monthly halal places check", then "Run workflow". Each run saves the new list in `data/halal-places/` and opens a GitHub issue containing the change report. On the 2nd, a Claude routine reads that issue and sends Haadi a short summary.

To use the HFSAA API, add your key under the repo's **Settings, Secrets and variables, Actions** as `HFSAA_API_KEY`.
