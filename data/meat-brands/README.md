# Meat brands and halal logos (Hanafi zabiha rules)

Two small tables the app's Foods scanner can use when a product contains meat.
Checked 2026-12-07.

## Files

- **`certified_meat_brands.csv`** has 139 brands and companies. There are 8 well-known retail brands
  I checked by hand, plus every HMS-certified slaughterhouse, processor and distributor in the
  places dataset (`us-halal-places/`).
- **`certifier_logos.csv`** has 11 rows, one for each halal logo a user might see on a package,
  with a verdict for each.
- **`build_meat_brands.py`** rebuilds both files. Run it after the monthly places scrape updates `us_halal_places.csv`.

## Verdicts (the same words in both files)

| verdict | What the app shows | Meaning |
|---|---|---|
| `likely_zabiha` | Likely zabiha (unconfirmed) | HMS: hand slaughter only. I found no written ban on stunning, so it's "likely", not "confirmed". |
| `zabiha_may_stun` | Hand-slaughtered, may use stunning (doubtful under Hanafi rules) | HFSAA, HMA Canada |
| `check_label` | Depends on the product: check the package | Midamar, K&N's |
| `not_confirmed` | Halal claimed, zabiha not confirmed | IFANCA, ISA, ISWA, AHF, HCC, Al Safa, Saffron Road, no logo |
| `not_zabiha` | Not zabiha (machine slaughter or stunning) | Halal Food Council USA, the "Zabiha Halal" brand |
| `not_certified` | Not currently certified | Revoked, expired or cancelled |

**Watch out:** the brand called "Zabiha Halal" says on its own website that it uses "machine and gas stunning".
The word "zabiha" in a brand name proves nothing.

## How the app should use it (meat products only)

1. Scan the barcode, then find the product in the barcode list.
2. If the ingredients mention meat (chicken, beef, lamb, turkey, goat, veal, and so on), take the product's
   `brand`, make it lowercase, and look for it in the `match_key` column. Only accept an exact match.
   A partial match would be wrong: "crescent" also matches "Crescent Valley", a different company.
3. If the brand is found, show that row's `display_label` and link to `evidence_url`.
4. If it isn't found, ask: **"Which halal logo is on the package?"** Show the 11 options from
   `certifier_logos.csv` and display that row's label.
5. For fresh meat from a butcher (no barcode), ask for the store and match it against the places list.

## Limits (read these)

- **Most zabiha meat isn't in the barcode list.** Of the brands above, only about 80 products
  matched (mostly Saffron Road, K&N's, Midamar). Small zabiha brands often have no barcode in
  USDA or Open Food Facts. So step 4, the logo question, will be the main path, not a rare backup.
- HMS lists *companies*. Some of them, like slaughterhouses and distributors, sell to stores and
  restaurants and don't have their own packaged brand. They're in the list in case their name is printed on a package.
- The 8 retail brands come from each brand's own website or HMS's list. The verdicts for Saffron Road and
  Nema are based on *missing* information: neither brand publishes how its animals are slaughtered.
- If HMS publishes a rule against stunning, `likely_zabiha` can become a firm "zabiha". Emailing HMS would settle this.
