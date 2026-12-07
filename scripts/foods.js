// FOODS: BARCODE LOOKUP
// 1. Clean up the barcode and pad it to 13 digits (a 12-digit UPC gets a 0 in front).
// 2. Fetch ONE small file: data/barcodes/shards/<last 3 digits>.json (about 190 KB).
//    Each file maps barcode -> [name, brand, ingredients, halal_label, source].
// 3. Not there? Ask Open Food Facts live, once, for this one barcode.
//    (Allowed: one request per real scan. Never use it to download in bulk.)
// 4. Run the ingredients through the same checker as the Ingredients section.
// 5. If the product has meat, the ingredient list can't prove zabiha, so check
//    the certified-brand list, then ask "Which halal logo do you see?".

const BARCODE_SHARDS_URL = 'data/barcodes/shards/';
const MEAT_BRANDS_URL = 'data/meat-brands/certified_meat_brands.csv';
const CERTIFIER_LOGOS_URL = 'data/meat-brands/certifier_logos.csv';
const OFF_PRODUCT_URL = 'https://world.openfoodfacts.org/api/v2/product/';

/** Turn whatever was typed or scanned into the 13-digit key, or null. */
function normalizeBarcode(raw) {
    let digits = String(raw || '').replace(/\D/g, '');
    if (digits.length === 14 && digits.startsWith('0')) digits = digits.slice(1); // GTIN-14 -> 13
    if (digits.length < 8 || digits.length > 13) return null;
    return digits.padStart(13, '0');
}

const shardCache = new Map();

/** Look the barcode up in our own product files. Resolves to a product or null. */
function lookupInShards(code) {
    const shard = code.slice(-3);
    if (!shardCache.has(shard)) {
        shardCache.set(shard, fetch(BARCODE_SHARDS_URL + shard + '.json')
            .then(r => (r.ok ? r.json() : null))
            .catch(() => null));
    }
    return shardCache.get(shard).then(rows => {
        const row = rows && rows[code];
        if (!row) return null;
        const [name, brand, ingredients, halalLabel, source] = row;
        return { code, name, brand, ingredients, halalLabel: halalLabel === 'yes', source: source || 'usda' };
    });
}

/** Ask Open Food Facts about one barcode. Resolves to a product or null. */
function lookupOnOpenFoodFacts(code) {
    const fields = 'product_name,product_name_en,brands,ingredients_text_en,ingredients_text,labels_tags';
    return fetch(OFF_PRODUCT_URL + encodeURIComponent(code) + '.json?fields=' + fields)
        .then(r => (r.ok ? r.json() : null))
        .then(json => {
            if (!json || json.status !== 1 || !json.product) return null;
            const p = json.product;
            return {
                code,
                name: p.product_name_en || p.product_name || '',
                brand: (p.brands || '').split(',')[0].trim(),
                ingredients: p.ingredients_text_en || p.ingredients_text || '',
                halalLabel: (p.labels_tags || []).some(t => /halal/.test(t)),
                source: 'off-live'
            };
        })
        .catch(() => null);
}

/** Small CSV reader (handles quoted fields with commas). Returns an array of objects. */
function parseCsv(text) {
    const rows = [];
    let row = [], field = '', quoted = false;
    for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        if (quoted) {
            if (ch === '"' && text[i + 1] === '"') { field += '"'; i++; }
            else if (ch === '"') quoted = false;
            else field += ch;
        } else if (ch === '"') quoted = true;
        else if (ch === ',') { row.push(field); field = ''; }
        else if (ch === '\n' || ch === '\r') {
            if (ch === '\r' && text[i + 1] === '\n') i++;
            row.push(field); field = '';
            if (row.some(f => f !== '')) rows.push(row);
            row = [];
        } else field += ch;
    }
    row.push(field);
    if (row.some(f => f !== '')) rows.push(row);
    const [header, ...body] = rows;
    return body.map(r => Object.fromEntries(header.map((h, n) => [h, r[n] || ''])));
}

let meatDataPromise = null;
/** Load the brand list and logo list once. */
function loadMeatData() {
    if (!meatDataPromise) {
        const get = url => fetch(url).then(r => (r.ok ? r.text() : '')).then(t => (t ? parseCsv(t) : [])).catch(() => []);
        meatDataPromise = Promise.all([get(MEAT_BRANDS_URL), get(CERTIFIER_LOGOS_URL)])
            .then(([brands, logos]) => ({ brands, logos }));
    }
    return meatDataPromise;
}

/** Brand names are matched exactly, after the same clean-up the brand list used
 *  ("K&N's" -> "k&n s"). A partial match would be wrong: "crescent" isn't "crescent foods". */
function brandKey(brand) {
    return String(brand || '').toLowerCase().replace(/[^a-z0-9&]+/g, ' ').trim();
}

function findCertifiedBrand(meatData, brand) {
    const key = brandKey(brand);
    if (!key) return null;
    return (meatData.brands || []).find(row => row.match_key === key) || null;
}

/** Find a product: our files first, then Open Food Facts. */
async function findProduct(code) {
    return (await lookupInShards(code)) || (await lookupOnOpenFoodFacts(code));
}

/* ---------------- Page ---------------- */

function sourceCredit(product) {
    const p = el('p', 'product-source');
    if (product.source === 'usda') {
        p.textContent = 'Product data: USDA FoodData Central.';
    } else {
        p.appendChild(document.createTextNode(product.source === 'usda+off'
            ? 'Product data: USDA FoodData Central and Open Food Facts. '
            : 'Product data: '));
        const a = el('a', null, 'Contains data from Open Food Facts');
        a.href = 'https://world.openfoodfacts.org/product/' + product.code;
        a.target = '_blank';
        a.rel = 'noopener';
        p.appendChild(a);
        p.appendChild(document.createTextNode(', available under the Open Database License.'));
    }
    return p;
}

/** Card with the verdict for a brand or a chosen halal logo. */
function renderMeatVerdict({ title, verdict, label, detail, link }) {
    const v = EXPLAIN.meatVerdicts[verdict] || EXPLAIN.meatVerdicts.not_confirmed;
    const box = el('div', 'certifier-verdict ' + v.color);
    const top = el('div', 'ingredient-top');
    top.appendChild(el('span', 'ingredient-name', title));
    top.appendChild(el('span', 'ingredient-tag ' + v.color, v.label || label));
    box.appendChild(top);
    box.appendChild(el('p', 'ingredient-why', v.explain));
    if (detail) box.appendChild(el('p', 'ingredient-why', detail));
    if (link && /^https?:\/\//.test(link)) {
        const a = el('a', 'place-link', 'See the evidence ↗');
        a.href = link;
        a.target = '_blank';
        a.rel = 'noopener';
        box.appendChild(a);
    }
    return box;
}

function renderMeatStep(product, meatData, onOutcome = () => {}) {
    const box = el('div', 'meat-step');
    box.appendChild(el('h4', 'result-explanation-title', 'The meat'));

    const brandRow = findCertifiedBrand(meatData, product.brand);
    if (brandRow) {
        if (brandRow.verdict !== 'check_label') onOutcome(brandRow.verdict, brandRow.display_label);
        box.appendChild(renderMeatVerdict({
            title: brandRow.brand,
            verdict: brandRow.verdict,
            label: brandRow.display_label,
            detail: EXPLAIN.foods.brandListed(brandRow.brand, brandRow.note),
            link: brandRow.evidence_url
        }));
        // check_label means "it depends on the package", so still ask about the logo.
        if (brandRow.verdict !== 'check_label') return box;
    }

    box.appendChild(el('p', 'result-explanation', EXPLAIN.foods.askLogo));
    const buttons = el('div', 'logo-buttons');
    const answer = el('div', 'logo-answer');
    meatData.logos.forEach(row => {
        const noLogo = /^no halal logo/i.test(row.logo);
        const btn = el('button', 'logo-button', row.logo);
        btn.type = 'button';
        btn.addEventListener('click', () => {
            buttons.querySelectorAll('.logo-button').forEach(b => b.classList.toggle('chosen', b === btn));
            onOutcome(noLogo ? 'no_logo' : row.verdict, row.display_label);
            answer.replaceChildren(renderMeatVerdict({
                title: row.logo,
                verdict: noLogo ? 'no_logo' : row.verdict,
                label: row.display_label,
                detail: noLogo ? '' : row.why
            }));
        });
        buttons.appendChild(btn);
    });
    if (!meatData.logos.length) answer.appendChild(el('p', 'ingredient-why', EXPLAIN.meatVerdicts.no_logo.explain));
    box.appendChild(buttons);
    box.appendChild(answer);
    return box;
}

function renderProduct(product, meatData) {
    const wrap = el('div', 'results-container');

    const head = el('div', 'product-head');
    head.appendChild(el('h3', 'product-name', product.name || 'Unnamed product'));
    const sub = [product.brand, 'Barcode ' + product.code.replace(/^0/, '')].filter(Boolean).join(' · ');
    head.appendChild(el('p', 'product-brand', sub));
    head.appendChild(sourceCredit(product));
    wrap.appendChild(head);

    if (!product.ingredients) {
        wrap.appendChild(el('p', 'group-text', EXPLAIN.foods.noIngredients));
        return wrap;
    }

    const result = checkIngredientLabel(product.ingredients);
    const card = renderLabelResult(result, { title: 'Ingredients check' });
    const body = card.querySelector('.result-body');

    if (product.halalLabel) body.insertBefore(el('p', 'label-note', EXPLAIN.foods.offTagged), body.children[2] || null);

    // Meat decides last: only matters if nothing is already haram.
    if (result.hasMeat && result.verdict !== 'haram') {
        // If meat was the only doubt, the meat answer becomes the product's answer.
        const onlyMeat = result.verdict === 'mushbooh' && result.items.every(i => i.status === 'halal' || i.isMeat);
        const onOutcome = (verdict, label) => {
            if (!onlyMeat) return;
            const v = EXPLAIN.meatVerdicts[verdict] || EXPLAIN.meatVerdicts.not_confirmed;
            const icon = card.querySelector('.result-icon');
            const badge = card.querySelector('.result-status-badge');
            icon.className = 'result-icon ' + v.color;
            icon.textContent = STATUS_ICONS[v.color];
            badge.className = 'result-status-badge ' + v.color;
            badge.textContent = v.label || label;
        };
        body.appendChild(renderMeatStep(product, meatData, onOutcome));
    }

    const details = el('details', 'fine-list');
    details.appendChild(el('summary', null, 'Full ingredient list from our data'));
    details.appendChild(el('p', 'ingredient-why', product.ingredients));
    body.appendChild(details);
    body.appendChild(el('p', 'label-note', EXPLAIN.foods.outdated));

    wrap.appendChild(card);
    return wrap;
}

async function showBarcode(raw, output) {
    const code = normalizeBarcode(raw);
    output.hidden = false;
    if (!code) {
        output.replaceChildren(el('p', 'group-text', 'That doesn\'t look like a barcode. Barcodes are 8 to 13 digits, printed under the stripes.'));
        return;
    }
    output.replaceChildren(el('p', 'group-text', 'Looking up ' + code.replace(/^0/, '') + '…'));
    const [product, meatData] = await Promise.all([findProduct(code), loadMeatData(), IngredientDB.load().catch(() => null)]);
    if (!product) {
        output.replaceChildren(el('p', 'group-text', EXPLAIN.foods.notFound(code.replace(/^0/, ''))));
        return;
    }
    output.replaceChildren(renderProduct(product, meatData));
}

/* ---------------- Camera scanning ---------------- */
// Uses the browser's built-in BarcodeDetector (Chrome on Android and some
// desktops). Where it's missing (like Safari on iPhone), people type the number.

function initCameraScan(onCode) {
    const button = document.getElementById('barcode-camera');
    const video = document.getElementById('barcode-video');
    const hint = document.getElementById('barcode-camera-hint');
    if (!button || !video) return;

    if (!('BarcodeDetector' in window) || !navigator.mediaDevices) {
        button.hidden = true;
        hint.textContent = 'Camera scanning works in Chrome on Android. On other phones, type the number under the barcode.';
        return;
    }

    let stream = null;
    function stop() {
        if (stream) stream.getTracks().forEach(t => t.stop());
        stream = null;
        video.hidden = true;
        button.textContent = '📷 Scan with camera';
    }

    button.addEventListener('click', async () => {
        if (stream) { stop(); return; }
        try {
            const detector = new BarcodeDetector({ formats: ['ean_13', 'ean_8', 'upc_a', 'upc_e'] });
            stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
            video.srcObject = stream;
            video.hidden = false;
            await video.play();
            button.textContent = 'Stop camera';
            const tick = async () => {
                if (!stream) return;
                const codes = await detector.detect(video).catch(() => []);
                if (codes.length) {
                    stop();
                    onCode(codes[0].rawValue);
                } else {
                    requestAnimationFrame(tick);
                }
            };
            tick();
        } catch (err) {
            stop();
            hint.textContent = 'We couldn\'t open the camera. Allow camera access, or type the number instead.';
        }
    });
}

function initFoods() {
    const form = document.getElementById('barcode-form');
    if (!form) return;
    const input = document.getElementById('barcode-input');
    const output = document.getElementById('barcode-results');

    form.addEventListener('submit', e => {
        e.preventDefault();
        showBarcode(input.value, output);
    });

    initCameraScan(code => {
        input.value = code;
        showBarcode(code, output);
    });
}

if (typeof module !== 'undefined') {
    module.exports = { normalizeBarcode, parseCsv, brandKey, findCertifiedBrand };
}
