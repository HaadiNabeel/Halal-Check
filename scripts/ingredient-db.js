// INGREDIENT DATABASE
// Loads data/ingredients.json: every single ingredient we know, its ruling
// (halal, haram, mushbooh, or conditional = "only if zabiha"), a plain-words
// reason, and the sources behind the ruling.
//
// To add or change an ingredient, edit data/ingredients.json. No code changes
// needed. Each item looks like:
//   {"name":"gelatin","aliases":["gelatine"],"status":"mushbooh","category":"...",
//    "why":"...","details":"...","sources":["additive-origin"]}
// "sources" are ids from the "sources" list at the top of the same file.

const INGREDIENTS_URL = 'data/ingredients.json';

const IngredientDB = {
    data: null,
    index: new Map(),   // every name and alias -> item
    names: [],          // every name and alias, for "did you mean"

    /** Load from a URL (browser) or from an already-parsed object (tests). */
    load(source = INGREDIENTS_URL) {
        if (this.data) return Promise.resolve(this);
        const got = typeof source === 'string'
            ? fetch(source).then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
            : Promise.resolve(source);
        return got.then(json => { this.use(json); return this; });
    },

    use(json) {
        this.data = json;
        this.index.clear();
        for (const item of json.items) {
            for (const key of [item.name, ...(item.aliases || [])]) {
                this.index.set(normalizeKey(key), item);
            }
        }
        this.names = [...this.index.keys()];
    },

    get ready() { return Boolean(this.data); },

    /** Find an ingredient by name, alias, E-number, or plural form. */
    lookup(text) {
        if (!this.data) return null;
        const key = normalizeKey(text);
        if (!key) return null;
        return this.index.get(key) || this.index.get(singular(key)) || null;
    },

    /**
     * Suggest a close spelling, only when it's a confident guess:
     * at least 6 letters typed, at most 2 letters off, and no tie.
     */
    suggest(text) {
        if (!this.data) return null;
        const key = normalizeKey(text);
        if (key.length < 6) return null;
        let best = null;
        let bestDistance = Infinity;
        let tie = false;
        for (const name of this.names) {
            if (Math.abs(name.length - key.length) > 2) continue;
            const d = editDistance(key, name);
            if (d === 0) return null;
            if (d < bestDistance) { best = name; bestDistance = d; tie = false; }
            else if (d === bestDistance && this.index.get(name) !== this.index.get(best)) tie = true;
        }
        return bestDistance <= 2 && !tie ? best : null;
    },

    /** Turn source ids into {title, note, url} objects. */
    sourcesFor(ids) {
        if (!this.data || !ids) return [];
        return ids.map(id => this.data.sources[id]).filter(Boolean);
    }
};

/** Lowercase, tidy spaces, and write E-numbers one way: "E 471" / "E-471" -> "e471". */
function normalizeKey(text) {
    return String(text || '')
        .toLowerCase()
        .replace(/[’`]/g, "'")
        .replace(/\s+/g, ' ')
        .trim()
        .replace(/^e[\s-]?(\d{3,4}[a-z]?)$/, 'e$1')
        .replace(/[.!?]+$/, '');
}

/** Very small plural-to-singular helper: berries -> berry, tomatoes -> tomato, nuts -> nut. */
function singular(word) {
    if (/ies$/.test(word) && word.length > 4) return word.slice(0, -3) + 'y';
    if (/(ches|shes|sses|xes|oes)$/.test(word)) return word.slice(0, -2);
    if (/s$/.test(word) && !/ss$/.test(word) && word.length > 3) return word.slice(0, -1);
    return word;
}

/** Number of single-letter edits to turn a into b (Levenshtein distance). */
function editDistance(a, b) {
    const prev = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
        let diag = prev[0];
        prev[0] = i;
        for (let j = 1; j <= b.length; j++) {
            const temp = prev[j];
            prev[j] = Math.min(prev[j] + 1, prev[j - 1] + 1, diag + (a[i - 1] === b[j - 1] ? 0 : 1));
            diag = temp;
        }
    }
    return prev[b.length];
}

if (typeof module !== 'undefined') {
    module.exports = { IngredientDB, normalizeKey, singular, editDistance };
}
