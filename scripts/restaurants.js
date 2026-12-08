// RESTAURANTS AND STORES
// Loads the US halal places list (data/halal-places/us_halal_places.json,
// rebuilt every month by the scraper) and lets people search and filter it.
// Each place links to the certifier's own page so people can verify it.

const PLACES_URL = 'data/halal-places/us_halal_places.json';
const PAGE_SIZE = 24;

// How each display_label is shown. "rank" sorts best first.
const PLACE_LEVELS = {
    'Likely zabiha (unconfirmed)': { rank: 0, css: 'level-likely', short: 'Likely zabiha' },
    'Hand-slaughtered, may use reversible stunning (doubtful under Hanafi rules)': { rank: 1, css: 'level-doubt', short: 'May use reversible stunning' },
    'Claims zabiha certification (not verified)': { rank: 2, css: 'level-doubt', short: 'Claims zabiha (not verified)' },
    'Halal claimed, zabiha not confirmed': { rank: 3, css: 'level-weak', short: 'Halal claimed, zabiha not confirmed' },
    'Not currently certified': { rank: 4, css: 'level-inactive', short: 'Not currently certified' }
};

const MEAT_WORDS = ['Chicken', 'Lamb', 'Goat', 'Veal', 'Beef', 'Turkey', 'Bison', 'Duck', 'Mutton'];

let placesCache = null;
let placesPromise = null;

/** Load the places file once. Resolves to an array (empty if it failed). */
function loadPlaces() {
    if (placesCache) return Promise.resolve(placesCache);
    if (!placesPromise) {
        placesPromise = fetch(PLACES_URL)
            .then(r => {
                if (!r.ok) throw new Error('HTTP ' + r.status);
                return r.json();
            })
            .then(rows => {
                placesCache = rows.map(row => preparePlace(row));
                return placesCache;
            })
            .catch(err => {
                console.warn('Could not load the places list:', err);
                placesPromise = null;
                throw err;
            });
    }
    return placesPromise;
}

/** Add helper fields used for searching and display. */
function preparePlace(p, today = new Date()) {
    // Check the certificate's end date against today. The list is only
    // re-checked monthly, and many HMS certificates end on Dec 31, so a
    // place can expire between checks.
    const expires = p.cert_expires ? new Date(p.cert_expires) : null;
    const startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    let expiredSinceCheck = false;
    let endsSoon = false;
    if (expires && !isNaN(expires)) {
        if (expires < startOfToday && p.display_label !== 'Not currently certified') {
            p = Object.assign({}, p, { display_label: 'Not currently certified' });
            expiredSinceCheck = true;
        } else if (expires - startOfToday < 31 * 24 * 3600 * 1000) {
            endsSoon = true;
        }
    }
    const level = PLACE_LEVELS[p.display_label] || { rank: 5, css: 'level-weak', short: p.display_label || 'Unknown' };
    const t = (p.type || '').toLowerCase();
    let group = 'other';
    if (t.includes('restaurant') || t.includes('caterer') || t.includes('dining')) group = 'restaurant';
    else if (t.includes('butcher')) group = 'butcher';
    else if (t.includes('grocery') || t.includes('market')) group = 'grocery';

    // HMS puts the meats it covers inside the "source" text.
    let meats = [];
    const productsMatch = (p.source || '').match(/products:([^)]*)/);
    if (productsMatch) {
        if (/ALL-PRODUCTS/.test(productsMatch[1])) meats = ['All products'];
        else meats = MEAT_WORDS.filter(m => new RegExp('\\b' + m + '\\b').test(productsMatch[1]));
    }

    return Object.assign({}, p, {
        _level: level,
        _group: group,
        _meats: meats,
        _inactive: p.display_label === 'Not currently certified',
        _expiredSinceCheck: expiredSinceCheck,
        _endsSoon: endsSoon,
        _search: [p.name, p.street, p.city, p.state, p.zip, p.certifier, p.type].join(' ').toLowerCase()
    });
}

/**
 * Filter places. filters = { query, state, group, level, hideInactive }
 * Every word in the query must appear somewhere in the place's details.
 */
function searchPlaces(places, filters) {
    const words = (filters.query || '').toLowerCase().split(/[\s,]+/).filter(Boolean);
    return places
        .filter(p => !filters.state || p.state === filters.state)
        .filter(p => !filters.group || p._group === filters.group)
        .filter(p => !filters.level || p.display_label === filters.level)
        .filter(p => !filters.hideInactive || !p._inactive)
        .filter(p => words.every(w => p._search.includes(w)))
        .sort((a, b) => a._level.rank - b._level.rank || a.name.localeCompare(b.name));
}

/** Small helper: make an element with a class and text. */
function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
}

function certifierLinkText(p) {
    if (/HMS/.test(p.certifier)) return 'See it on the HMS website';
    if (/HFSAA/.test(p.source)) return 'Look it up on HFSAA\'s store locator';
    if (/NY Dept/.test(p.source)) return 'See the NY State registry';
    return 'See the source';
}

/** Build one place card (uses textContent everywhere, so it's safe). */
function renderPlaceCard(p) {
    const card = el('article', 'place-card ' + p._level.css);

    const top = el('div', 'place-top');
    top.appendChild(el('h4', 'place-name', p.name));
    top.appendChild(el('span', 'place-badge ' + p._level.css, p._level.short));
    card.appendChild(top);

    const typeText = p.type && p.type !== 'unknown' ? p.type : '';
    const address = [p.street, p.city, [p.state, p.zip].filter(Boolean).join(' ')].filter(Boolean).join(', ');
    if (address || typeText) card.appendChild(el('p', 'place-address', [typeText, address].filter(Boolean).join(' · ')));
    if (p.phone) {
        const phone = el('a', 'place-phone', p.phone);
        phone.href = 'tel:' + p.phone.replace(/[^\d+]/g, '');
        card.appendChild(phone);
    }

    // Plain-words reason for the badge.
    const why = p._expiredSinceCheck
        ? EXPLAIN.placesExpired(p.cert_expires, p.date_checked)
        : EXPLAIN.places[p.display_label];
    if (why) card.appendChild(el('p', 'place-why', why));

    const facts = [];
    if (p.certifier) facts.push('Certifier: ' + p.certifier);
    if (p._meats.length) facts.push('Covers: ' + p._meats.join(', '));
    if (p.cert_status && p.cert_status !== 'certified') facts.push('Status: ' + p.cert_status);
    if (p.cert_expires) facts.push((p._inactive ? 'Certificate ended: ' : p._endsSoon ? '⏳ Certificate ends soon: ' : 'Certificate ends: ') + p.cert_expires);
    if (p.date_checked) facts.push('Last checked: ' + p.date_checked);
    if (facts.length) card.appendChild(el('p', 'place-facts', facts.join(' · ')));

    // The standard HMS/HFSAA notes repeat the badge explanation, so only show
    // notes that add something (like "only the butcher counter is certified").
    const note = p.zabiha_note || '';
    if (note && (!/^(HMS certifies|HFSAA requires)/.test(note) || /butcher/i.test(note))) {
        card.appendChild(el('p', 'place-note', '⚠ ' + note));
    }

    if (p.source_url && /^https?:\/\//.test(p.source_url)) {
        const link = el('a', 'place-link', certifierLinkText(p) + ' ↗');
        link.href = p.source_url;
        link.target = '_blank';
        link.rel = 'noopener';
        card.appendChild(link);
    }
    return card;
}

/** Wire up the Restaurants section. */
function initRestaurants() {
    const form = document.getElementById('places-form');
    if (!form) return;
    const queryInput = document.getElementById('places-query');
    const stateSelect = document.getElementById('places-state');
    const typeSelect = document.getElementById('places-type');
    const levelSelect = document.getElementById('places-level');
    const hideInactive = document.getElementById('places-hide-inactive');
    const countText = document.getElementById('places-count');
    const list = document.getElementById('places-list');
    const moreButton = document.getElementById('places-more');

    let results = [];
    let shown = 0;

    function showMore() {
        const next = results.slice(shown, shown + PAGE_SIZE);
        next.forEach(p => list.appendChild(renderPlaceCard(p)));
        shown += next.length;
        moreButton.hidden = shown >= results.length;
    }

    function update() {
        if (!placesCache) return;
        // Picking "Not currently certified" only makes sense with inactive places shown.
        if (levelSelect.value === 'Not currently certified') hideInactive.checked = false;
        results = searchPlaces(placesCache, {
            query: queryInput.value,
            state: stateSelect.value,
            group: typeSelect.value,
            level: levelSelect.value,
            hideInactive: hideInactive.checked
        });
        list.replaceChildren();
        shown = 0;
        countText.textContent = results.length === 0
            ? 'No places match. Try a nearby city, fewer words, or "All states". Our list is strongest in NY, IL, CA, TX and NJ.'
            : `${results.length.toLocaleString()} place${results.length === 1 ? '' : 's'} found. Best-certified first.`;
        showMore();
    }

    let timer = null;
    queryInput.addEventListener('input', () => {
        clearTimeout(timer);
        timer = setTimeout(update, 200);
    });
    [stateSelect, typeSelect, levelSelect, hideInactive].forEach(c => c.addEventListener('change', update));
    form.addEventListener('submit', e => { e.preventDefault(); update(); });
    moreButton.addEventListener('click', showMore);

    loadPlaces()
        .then(places => {
            const states = [...new Set(places.map(p => p.state).filter(Boolean))].sort();
            states.forEach(s => stateSelect.appendChild(new Option(s, s)));
            update();
        })
        .catch(() => {
            countText.textContent = 'The restaurant list couldn\'t be loaded. If you opened this page as a file on your computer, '
                + 'run it through a small web server instead (see the README). Otherwise, please try again later.';
        });

    // Let other parts of the page set the search box.
    window.setRestaurantQuery = (q) => {
        queryInput.value = q;
        update();
    };
}
