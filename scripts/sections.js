// PAGE WIRING FOR THE NEW SECTIONS
// - General search at the top: checks Ingredients, Foods and Restaurants at once.
// - "Whole ingredient label" checker in the Ingredients section.
// - Foods placeholder link.
// The single-ingredient box is still handled by app.js.

const STATUS_ICONS = { halal: '✓', haram: '✗', mushbooh: '?', mushboohMinor: '?', unknown: '⚠' };
const STATUS_WORDS = { halal: 'Halal', haram: 'Haram', mushbooh: 'Mushbooh', mushboohMinor: 'Minor doubt', unknown: 'Not in our list' };

const EXAMPLE_LABEL = 'Ingredients: Sugar, corn syrup, modified corn starch, gelatin, citric acid, '
    + 'contains 2% or less of: natural and artificial flavors, mono- and diglycerides, carmine (color), red 40. '
    + 'Pork-free.';

/**
 * Build the result card for a whole label.
 * result comes from checkIngredientLabel() in ingredient-check.js.
 */
function renderLabelResult(result, { compact = false } = {}) {
    const card = el('div', 'result-card label-card');

    const header = el('div', 'result-header');
    header.appendChild(el('div', 'result-icon ' + result.verdict, STATUS_ICONS[result.verdict]));
    const info = el('div', 'result-info');
    info.appendChild(el('h3', 'result-food-name', compact ? 'Your search' : 'Your ingredient label'));
    info.appendChild(el('div', 'result-status-badge ' + result.verdict, result.badge));
    header.appendChild(info);
    card.appendChild(header);

    const body = el('div', 'result-body');
    body.appendChild(el('h4', 'result-explanation-title', 'Why?'));
    body.appendChild(el('p', 'result-explanation', result.summary));
    result.notes.forEach(n => body.appendChild(el('p', 'label-note', n)));

    if (result.items.length) {
        // Show the important ones; fold the plain halal ones away.
        const flagged = result.items.filter(i => i.status !== 'halal');
        const fine = result.items.filter(i => i.status === 'halal');

        if (flagged.length) {
            body.appendChild(el('h4', 'result-explanation-title', 'Ingredients to know about'));
            const ul = el('ul', 'ingredient-list');
            flagged.forEach(i => ul.appendChild(renderIngredientRow(i)));
            body.appendChild(ul);
        }
        if (fine.length) {
            const details = el('details', 'fine-list');
            details.appendChild(el('summary', null, `${fine.length} ingredient${fine.length === 1 ? '' : 's'} that ${fine.length === 1 ? 'is' : 'are'} fine`));
            const ul = el('ul', 'ingredient-list');
            fine.forEach(i => ul.appendChild(renderIngredientRow(i)));
            details.appendChild(ul);
            if (flagged.length === 0) details.open = true;
            body.appendChild(details);
        }
    }
    card.appendChild(body);
    return card;
}

function renderIngredientRow(item) {
    const li = el('li', 'ingredient-row ' + item.status);
    const top = el('div', 'ingredient-top');
    top.appendChild(el('span', 'ingredient-name', item.term));
    top.appendChild(el('span', 'ingredient-tag ' + item.status, STATUS_WORDS[item.status]));
    li.appendChild(top);
    li.appendChild(el('p', 'ingredient-why', item.explanation));
    return li;
}

/* ---------------- Whole-label checker ---------------- */
function initLabelChecker() {
    const form = document.getElementById('label-check-form');
    const input = document.getElementById('label-input');
    const output = document.getElementById('label-results');
    const exampleButton = document.getElementById('label-example-button');

    function run() {
        const result = checkIngredientLabel(input.value);
        const wrap = el('div', 'results-container');
        wrap.appendChild(renderLabelResult(result));
        output.replaceChildren(wrap);
        output.hidden = false;
        // Hide the single-ingredient card so two results don't stack up.
        const single = document.getElementById('results-section');
        if (single) single.style.display = 'none';
        setTimeout(() => output.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 50);
    }

    form.addEventListener('submit', e => { e.preventDefault(); run(); });
    exampleButton.addEventListener('click', () => { input.value = EXAMPLE_LABEL; run(); });

    // Link from the Foods placeholder straight to the label box.
    const foodsLink = document.getElementById('foods-to-label');
    if (foodsLink) foodsLink.addEventListener('click', () => setTimeout(() => input.focus(), 400));

    window.checkLabelText = (text) => { input.value = text; run(); };
}

/* ---------------- General search ---------------- */
function initGeneralSearch() {
    const form = document.getElementById('general-search-form');
    const input = document.getElementById('general-input');
    const output = document.getElementById('general-results');

    function group(title, sectionId) {
        const box = el('div', 'result-group');
        const head = el('div', 'result-group-head');
        head.appendChild(el('h3', 'result-group-title', title));
        const jump = el('a', 'result-group-link', 'Go to section ↓');
        jump.href = '#' + sectionId;
        head.appendChild(jump);
        box.appendChild(head);
        return box;
    }

    async function run(e) {
        e.preventDefault();
        const q = input.value.trim();
        if (!q) return;
        output.replaceChildren();
        output.hidden = false;

        const looksLikeLabel = /[,;]/.test(q) || q.split(/\s+/).length > 6;
        const looksLikeBarcode = /^\d{8,14}$/.test(q.replace(/\s|-/g, ''));
        let anything = false;

        // 1. Foods (barcodes)
        if (looksLikeBarcode) {
            const box = group('🥫 Foods', 'foods');
            box.appendChild(el('p', 'group-text', 'That looks like a barcode. Barcode lookup is coming soon. For now, paste the ingredient list from the package and we\'ll check it.'));
            output.appendChild(box);
            anything = true;
        }

        // 2. Ingredients
        if (!looksLikeBarcode) {
            const result = checkIngredientLabel(q);
            const box = group('🧂 Ingredients', 'ingredients');
            const unknownSingle = !looksLikeLabel && result.verdict === 'unknown';
            if (!unknownSingle) {
                box.appendChild(renderLabelResult(result, { compact: true }));
                output.appendChild(box);
                anything = true;
            } else if (typeof findClosestMatch === 'function') {
                const guess = findClosestMatch(q);
                if (guess) {
                    const p = el('p', 'group-text', `"${q}" isn't in our ingredient list. Did you mean `);
                    const btn = el('button', 'inline-link', guess.match);
                    btn.type = 'button';
                    btn.addEventListener('click', () => { input.value = guess.match; form.requestSubmit(); });
                    p.appendChild(btn);
                    p.appendChild(document.createTextNode('?'));
                    box.appendChild(p);
                    output.appendChild(box);
                    anything = true;
                }
            }
        }

        // 3. Restaurants (skip for long labels)
        if (!looksLikeLabel) {
            const box = group('🍽️ Restaurants and stores', 'restaurants');
            try {
                const places = await loadPlaces();
                const matches = searchPlaces(places, { query: q, hideInactive: true });
                if (matches.length) {
                    box.appendChild(el('p', 'group-text', `${matches.length} place${matches.length === 1 ? '' : 's'} match "${q}". Here are the best-certified ones:`));
                    const list = el('div', 'places-list');
                    matches.slice(0, 3).forEach(p => list.appendChild(renderPlaceCard(p)));
                    box.appendChild(list);
                    if (matches.length > 3) {
                        const all = el('button', 'secondary-button', `See all ${matches.length} in Restaurants`);
                        all.type = 'button';
                        all.addEventListener('click', () => {
                            window.setRestaurantQuery(q);
                            document.getElementById('restaurants').scrollIntoView({ behavior: 'smooth' });
                        });
                        box.appendChild(all);
                    }
                    output.appendChild(box);
                    anything = true;
                }
            } catch (err) {
                // The Restaurants section already explains the loading problem.
            }
        }

        if (!anything) {
            output.appendChild(el('p', 'group-text',
                `We couldn't find "${q}" anywhere: not in our ingredient list and not in the restaurant list. `
                + 'Try a different spelling, paste the full ingredient list, or search a city or ZIP code.'));
        }
    }

    form.addEventListener('submit', run);
}

function initSections() {
    initLabelChecker();
    initGeneralSearch();
    if (typeof initRestaurants === 'function') initRestaurants();
    // app.js focuses its own box on load; the general search is the main entry point.
    const general = document.getElementById('general-input');
    if (general && !location.hash) {
        general.focus();
        window.scrollTo(0, 0);
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSections);
} else {
    initSections();
}
