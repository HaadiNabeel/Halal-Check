# Halal Check

A free website that tells you if food is **Halal**, **Haram** or **Mushbooh** (doubtful), and always explains why in plain words, with the sources behind each ruling.

**Standard:** zabiha meat (Muslim hand slaughter, God's name over each animal, no stunning), Hanafi rulings, United States.

## Sections

| Section | What it does | Code |
|---|---|---|
| General search | One box at the top. Checks ingredients, barcodes and restaurants at once and groups the answers by section. | `scripts/sections.js` |
| Ingredients | Check one ingredient, or paste a whole ingredient label and get one verdict with a reason and sources for each part. | `scripts/ingredient-check.js` |
| Foods | Type or scan a barcode. Finds the product's ingredients, checks them, and for meat asks which halal logo is on the package. | `scripts/foods.js` |
| Restaurants | Search and filter the US halal places list, with a link to each certifier's page. Certificates past their end date are marked "Not currently certified" automatically. | `scripts/restaurants.js` |

## Data files (edit these, not the code)

- `data/ingredients.json`: every single ingredient we know (about 450), with its ruling, a plain-words reason, and source ids. The `sources` list at the top of the file explains each source (Quran verses, hadith, Hanafi rulings).
- `data/meat-brands/certified_meat_brands.csv` and `certifier_logos.csv`: known meat brands and halal logos, with a verdict for each. Rebuilt by `build_meat_brands.py` (see `data/meat-brands/README.md`).
- `data/halal-places/us_halal_places.json`: the restaurant and store list, re-checked monthly.
- `data/barcodes/shards/NNN.json`: **not in the repo yet**. The 1,000 barcode files (193 MB) built on the Mac in `~/Downloads/halal-barcodes/shards/`. Copy that folder here to use them. Until then, barcode lookups go straight to Open Food Facts.

## Code

- `scripts/ingredient-check.js`: the one rule set used everywhere. Its `RULES` list handles context ("fish gelatin", "pork-free", "wine vinegar", certification logos). Anything no rule covers is looked up in `data/ingredients.json`.
- `scripts/ingredient-db.js`: loads `data/ingredients.json` and handles names, aliases, E-numbers, plurals and "did you mean".
- `scripts/explain.js`: **every sentence the site says** (the app's "personality"). Change wording here without touching the logic.
- `scripts/foods.js`, `scripts/restaurants.js`, `scripts/sections.js`: the three sections and the page wiring.

## Running it on your computer

Open a terminal in this folder and run:

```
python3 -m http.server 8000
```

Then visit http://localhost:8000. (Double-clicking `index.html` doesn't work, because browsers block a page opened as a file from loading the data files.)

## Credits

Places: Halal Monitoring Services (HMS), HFSAA, NY State Department of Agriculture & Markets.
Food data: USDA FoodData Central and Open Food Facts. Contains data from Open Food Facts, available under the Open Database License.
