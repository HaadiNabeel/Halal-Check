// PAGE WIRING FOR THE NEW SECTIONS
// - General search at the top: checks Ingredients, Foods and Restaurants at once.
// - "Whole ingredient label" checker in the Ingredients section.
// - "One ingredient" box (same checker, plus "did you mean").
// - Sources list built from data/ingredients.json.
// Foods (barcodes) live in foods.js, Restaurants in restaurants.js.

const STATUS_ICONS = { halal: '✓', haram: '✗', mushbooh: '?', mushboohMinor: '?', conditional: '?', unknown: '⚠' };
const STATUS_WORDS = { halal: 'Halal', haram: 'Haram', mushbooh: 'Mushbooh', mushboohMinor: 'Minor doubt', conditional: 'Only if zabiha', unknown: 'Not in our list' };

const EXAMPLE_LABEL = 'Ingredients: Sugar, corn syrup, modified corn starch, gelatin, citric acid, '
    + 'contains 2% or less of: natural and artificial flavors, mono- and diglycerides, carmine (color), red 40. '
    + 'Pork-free.';

/**
 * Build the result card for a whole label.
 * result comes from checkIngredientLabel() in ingredient-check.js.
 */
function renderLabelResult(result, { title = 'Your ingredient label' } = {}) {
    const card = el('div', 'result-card label-card');

    const header = el('div', 'result-header');
    header.appendChild(el('div', 'result-icon ' + result.verdict, STATUS_ICONS[result.verdict]));
    const info = el('div', 'result-info');
    info.appendChild(el('h3', 'result-food-name', title));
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
    const refs = IngredientDB.sourcesFor(item.refs);
    if (refs.length) {
        const p = el('p', 'ingredient-refs', 'Based on: ');
        refs.forEach((ref, n) => {
            if (n) p.appendChild(document.createTextNode(' · '));
            if (ref.url) {
                const a = el('a', null, ref.title);
                a.href = ref.url;
                a.target = '_blank';
                a.rel = 'noopener';
                a.title = ref.note;
                p.appendChild(a);
            } else {
                const span = el('span', null, ref.title);
                span.title = ref.note;
                p.appendChild(span);
            }
        });
        li.appendChild(p);
    }
    return li;
}

/* ---------------- Whole-label checker ---------------- */
function initLabelChecker() {
    const form = document.getElementById('label-check-form');
    const input = document.getElementById('label-input');
    const output = document.getElementById('label-results');
    const exampleButton = document.getElementById('label-example-button');

    async function run() {
        await IngredientDB.load().catch(() => null);
        const result = checkIngredientLabel(input.value);
        const wrap = el('div', 'results-container');
        wrap.appendChild(renderLabelResult(result));
        output.replaceChildren(wrap);
        output.hidden = false;
        // Hide the single-ingredient card so two results don't stack up.
        document.getElementById('single-results').hidden = true;
        setTimeout(() => output.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 50);
    }

    form.addEventListener('submit', e => { e.preventDefault(); run(); });
    exampleButton.addEventListener('click', () => { input.value = EXAMPLE_LABEL; run(); });

    // Link from the Foods placeholder straight to the label box.
    const foodsLink = document.getElementById('foods-to-label');
    if (foodsLink) foodsLink.addEventListener('click', () => setTimeout(() => input.focus(), 400));

    window.checkLabelText = (text) => { input.value = text; run(); };
}

/* ---------------- One ingredient ---------------- */
/** Check one word; returns a DOM node (result card or "did you mean"). */
function singleIngredientNode(q, onPick) {
    const result = checkIngredientLabel(q);
    if (result.verdict !== 'unknown') return renderLabelResult(result, { title: q });

    const box = el('div', 'result-card');
    const guess = IngredientDB.suggest(q);
    if (guess) {
        const p = el('p', 'group-text', `"${q}" isn't in our ingredient list. Did you mean `);
        const btn = el('button', 'inline-link', guess);
        btn.type = 'button';
        btn.addEventListener('click', () => onPick(guess));
        p.appendChild(btn);
        p.appendChild(document.createTextNode('?'));
        box.appendChild(p);
    } else {
        box.appendChild(el('p', 'group-text', `"${q}" isn't in our ingredient list yet. If it's on a package, paste the whole ingredient list in the box on the right and we'll check the rest. Common things to watch for: pork, alcohol, gelatin, carmine (E120), and meat without a zabiha certification.`));
    }
    return box;
}

function initSingleIngredient() {
    const form = document.getElementById('halal-check-form');
    const input = document.getElementById('food-input');
    const output = document.getElementById('single-results');

    async function run(q) {
        await IngredientDB.load().catch(() => null);
        const wrap = el('div', 'results-container');
        wrap.appendChild(singleIngredientNode(q, pick => { input.value = pick; run(pick); }));
        output.replaceChildren(wrap);
        output.hidden = false;
        document.getElementById('label-results').hidden = true;
        setTimeout(() => output.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 50);
    }
    form.addEventListener('submit', e => {
        e.preventDefault();
        if (input.value.trim()) run(input.value.trim());
    });
}

/** Fill the "Sources behind the ingredient rulings" list. */
function renderRulingSources() {
    const list = document.getElementById('ruling-sources');
    if (!list || !IngredientDB.data) return;
    Object.values(IngredientDB.data.sources).forEach(src => {
        const li = el('li');
        if (src.url) {
            const a = el('a', null, src.title);
            a.href = src.url;
            a.target = '_blank';
            a.rel = 'noopener';
            li.appendChild(a);
        } else {
            li.appendChild(el('strong', null, src.title));
        }
        li.appendChild(document.createTextNode(': ' + src.note));
        list.appendChild(li);
    });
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
        const jump = el('a', 'result-group-link', 'Open this tab →');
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
            const inner = el('div');
            box.appendChild(inner);
            output.appendChild(box);
            await showBarcode(q, inner);
            anything = true;
        }

        // 2. Ingredients
        if (!looksLikeBarcode) {
            await IngredientDB.load().catch(() => null);
            const result = checkIngredientLabel(q);
            const box = group('🧂 Ingredients', 'ingredients');
            if (looksLikeLabel) {
                box.appendChild(renderLabelResult(result));
                output.appendChild(box);
                anything = true;
            } else if (result.verdict !== 'unknown' || IngredientDB.suggest(q)) {
                box.appendChild(singleIngredientNode(q, pick => { input.value = pick; form.requestSubmit(); }));
                output.appendChild(box);
                anything = true;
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
                            location.hash = 'restaurants';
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

/* ---------------- Tabs ---------------- */
// Each section is its own tab. The address ends in #ingredients, #foods,
// #restaurants or #sources, so the back button and bookmarks work.
const VIEWS = ['home', 'ingredients', 'foods', 'restaurants', 'sources'];

function showView() {
    const wanted = location.hash.slice(1);
    const view = VIEWS.includes(wanted) ? wanted : 'home';
    document.querySelectorAll('.view').forEach(v => { v.hidden = v.id !== view; });
    document.querySelectorAll('.section-nav-link').forEach(a => {
        const on = a.dataset.view === view;
        a.classList.toggle('active', on);
        if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    window.scrollTo(0, 0);
    const focusId = { home: 'general-input', ingredients: 'food-input', foods: 'barcode-input', restaurants: 'places-query' }[view];
    const box = focusId && document.getElementById(focusId);
    if (box && window.matchMedia('(min-width: 700px)').matches) box.focus({ preventScroll: true });
}

function initSections() {
    showView();
    window.addEventListener('hashchange', showView);
    initLabelChecker();
    initSingleIngredient();
    initGeneralSearch();
    initFoods();
    initRestaurants();
    IngredientDB.load().then(renderRulingSources).catch(() => {
        const note = el('p', 'group-text', 'The ingredient list couldn\'t be loaded. If you opened this page as a file, run it through a small web server instead (see the README).');
        document.getElementById('ingredients').prepend(note);
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSections);
} else {
    initSections();
}
