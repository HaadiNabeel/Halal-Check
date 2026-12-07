# Halal Check

A free website that tells you if food is **Halal**, **Haram** or **Mushbooh** (doubtful), and always explains why in plain words.

**Standard:** zabiha meat, Hanafi rulings, United States.

## Sections

| Section | What it does | Code |
|---|---|---|
| General search | One box at the top. Checks ingredients, barcodes and restaurants at once and groups the answers by section. | `scripts/sections.js` |
| Ingredients | Check one ingredient, or paste a whole ingredient label and get one verdict with a reason for each part. | `scripts/app.js` (one item), `scripts/ingredient-check.js` (whole label) |
| Foods | Barcode lookup. **Coming soon**: waiting on the barcode-to-ingredients list. | `index.html` placeholder |
| Restaurants | Search and filter the US halal places list, with a link to each certifier's page. | `scripts/restaurants.js` |

## Files

- `scripts/halal-logic.js`: the hand-checked single-ingredient list and lookup.
- `scripts/ingredient-check.js`: the whole-label checker. Its `RULES` list decides each ingredient, top to bottom. To change a ruling, edit a rule there.
- `scripts/explain.js`: **every sentence the site says** (the app's "personality"). Change wording here without touching the logic.
- `scripts/restaurants.js`: loads `data/halal-places/us_halal_places.json` (added by the monthly halal places update) and shows the cards.
- `scripts/sections.js`: connects the general search, label checker and restaurants to the page.

## Running it on your computer

Open a terminal in this folder and run:

```
python3 -m http.server 8000
```

Then visit http://localhost:8000. (Double-clicking `index.html` works for ingredients, but the browser blocks the restaurant list from loading that way.)

## Credits

Places: Halal Monitoring Services (HMS), HFSAA, NY State Department of Agriculture & Markets.
Food data (coming): USDA FoodData Central and Open Food Facts. Contains data from Open Food Facts, available under the Open Database License.
