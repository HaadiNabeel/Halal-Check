// FULL INGREDIENT LABEL CHECKER
// Paste a whole ingredient list and get ONE verdict, with a reason for each
// ingredient that matters.
//
// How it works, step by step:
//   1. Look for "free-from" promises ("pork-free", "no alcohol") and remove
//      them, so they don't set off a warning.
//   2. Look for a halal certification mention ("certified halal", "IFANCA").
//   3. Split the label into ingredients at commas, keeping anything in
//      (brackets) with the ingredient it describes.
//   4. Run each ingredient through RULES below (top to bottom). The worst
//      match wins for that ingredient.
//   5. The worst ingredient decides the overall verdict.
//
// Words no rule covers are looked up in data/ingredients.json (IngredientDB).
// Explanations come from EXPLAIN in explain.js.

// Severity order: higher = worse.
const SEVERITY = { halal: 0, unknown: 1, mushboohMinor: 2, conditional: 3, mushbooh: 3, haram: 4 };

// Which sources (ids in data/ingredients.json) back each kind of reason.
const REASON_REFS = {
    pork: ['quran-2-173'], porkHidden: ['quran-2-173'], porkGelatin: ['quran-2-173'], lard: ['quran-2-173'], blood: ['quran-2-173'],
    alcohol: ['quran-5-90'], cookingAlcohol: ['quran-5-90'], ethanol: ['quran-5-90'],
    insect: ['ibn-majah-3314', 'hanafi-insects'], insectFood: ['ibn-majah-3314', 'hanafi-insects'], dealcoholized: ['quran-5-90'], shellac: ['additive-origin'],
    shellfishHanafi: ['hanafi-seafood'], shrimpDisputed: ['hanafi-seafood'],
    fish: ['quran-5-96', 'hanafi-seafood'], fishGelatin: ['quran-5-96'],
    meat: ['zabiha-standard', 'quran-6-121'], beefGelatin: ['zabiha-standard'], kosherGelatin: ['zabiha-standard'],
    animalFat: ['zabiha-standard'], collagen: ['zabiha-standard', 'additive-origin'], halalMeat: ['zabiha-standard'],
    gelatinUnknown: ['additive-origin', 'quran-2-173'],
    rennet: ['hanafi-rennet'], enzymes: ['hanafi-rennet', 'additive-origin'], whey: ['hanafi-rennet'],
    vanillaExtract: ['hanafi-alcohol-flavoring'], vinegar: ['muslim-2051'],
    eNumberAnimal: ['additive-origin'], cysteine: ['additive-origin'], boneChar: ['additive-origin'], naturalFlavor: ['additive-origin'],
    plain: ['default-permissible'], plantGelling: ['default-permissible'], microbialRennet: ['default-permissible'],
    eNumberSafe: ['default-permissible'], sugarAlcohol: ['default-permissible'], nonAlcoholic: ['default-permissible']
};

// Reasons that mean "this is meat or comes from a slaughtered animal".
const MEAT_REASONS = new Set(['meat', 'animalFat', 'halalMeat']);

const HALAL_WORD = /\b(halal|zabiha|zabihah|dhabiha)\b/;

// Each rule:
//   match   - regex tested against one ingredient (lowercase)
//   unless  - skip the rule if this also matches
//   status  - halal | mushboohMinor | mushbooh | haram
//   why     - key into EXPLAIN.reasons
//   context - optional list of { when, status, why } checked first; lets
//             "fish gelatin" or "halal beef" get a different answer
//   certOk  - true if a halal certification on the label clears the doubt
//   origins - where an additive can come from, shown for E-numbers
//   final   - stop checking other rules if this one matches (used for
//             look-alikes such as "wine vinegar" or "root beer")
const RULES = [
    // ---------- Things that are fine even though they contain a scary word ----------
    { match: /\b(root|ginger|birch) beer\b|\bginger ale\b|\bbeer[- ]?free\b/, status: 'halal', why: 'nonAlcoholic', final: true },
    { match: /\b(non[- ]?alcoholic|alcohol[- ]free|de-?alcoholi[sz]ed|0\.0%?) (beer|wine|champagne|sparkling wine|cider)\b/, status: 'mushbooh', why: 'dealcoholized', final: true },
    { match: /\bblood oranges?\b/, status: 'halal', why: 'plain', final: true },
    { match: /\blocust bean\b/, status: 'halal', why: 'plantGelling', final: true },
    { match: /\b(crickets?|cricket (flour|powder|protein)|mealworms?|grasshoppers?|silkworms?|insects?|insect (flour|protein)|ants?|larvae|grubs?|black soldier fly)\b/, status: 'haram', why: 'insectFood' },
    { match: /\bvinegar\b/, status: 'halal', why: 'vinegar', final: true },
    { match: /\bsugar alcohols?\b|\b(sorbitol|maltitol|xylitol|erythritol|mannitol|isomalt|lactitol)\b/, status: 'halal', why: 'sugarAlcohol', final: true },
    { match: /\b(cetyl|stearyl|cetearyl|benzyl) alcohol\b/, status: 'halal', why: 'plain', final: true },

    // ---------- Gelatin and collagen (context decides) ----------
    {
        match: /\bgelatine?\b|\be ?441\b/, status: 'mushbooh', why: 'gelatinUnknown', certOk: true, meatLike: true,
        context: [
            { when: /\b(pork|porcine|pig|swine)\b/, status: 'haram', why: 'porkGelatin' },
            { when: /\b(fish|marine|tilapia|cod|isinglass)\b/, status: 'halal', why: 'fishGelatin' },
            { when: HALAL_WORD, status: 'mushbooh', why: 'halalMeat' },
            { when: /\b(agar|vegan|vegetable|plant|pectin|carrageenan)\b/, status: 'halal', why: 'plantGelling' },
            { when: /\bkosher\b/, status: 'mushbooh', why: 'kosherGelatin' },
            { when: /\b(beef|bovine|cow|cattle)\b/, status: 'mushbooh', why: 'beefGelatin' }
        ]
    },
    {
        match: /\bcollagen\b/, status: 'mushbooh', why: 'collagen', certOk: true, meatLike: true,
        context: [
            { when: /\b(pork|porcine|pig)\b/, status: 'haram', why: 'porkGelatin' },
            { when: /\b(fish|marine)\b/, status: 'halal', why: 'fishGelatin' },
            { when: HALAL_WORD, status: 'mushbooh', why: 'halalMeat' }
        ]
    },
    { match: /\b(agar|agar[- ]agar|pectin|carrageenan|alginate|e ?40[0-7])\b/, status: 'halal', why: 'plantGelling' },

    // ---------- Pork ----------
    { match: /\b(pork|pig|pigs|swine|hog|porcine|lard|bacon|ham|hams|prosciutto|pancetta|guanciale)\b/,
      unless: /\b(turkey|beef|chicken|imitation|vegan|veggie|meatless|plant[- ]based|soy)\b[^,]*\b(bacon|ham)\b|\b(bacon|ham)\b[^,]*\bflavou?r/,
      status: 'haram', why: 'pork',
      context: [{ when: /\blard\b/, status: 'haram', why: 'lard' }] },
    { match: /\b(pepperoni|salami|chorizo|mortadella|bratwurst|kielbasa)\b/, status: 'haram', why: 'porkHidden',
      context: [
          { when: HALAL_WORD, status: 'mushbooh', why: 'halalMeat' },
          { when: /\b(beef|turkey|chicken)\b/, status: 'mushbooh', why: 'meat' }
      ] },

    // ---------- Alcohol ----------
    { match: /\b(wine|wines|beer|ale|lager|rum|brandy|whiske?y|vodka|gin|tequila|sake|liqueur|bourbon|sherry|port wine|champagne|cognac|marsala|kirsch|schnapps|stout)\b/,
      status: 'haram', why: 'alcohol' },
    { match: /\b(mirin|cooking wine|shaoxing|rice wine)\b/, status: 'haram', why: 'cookingAlcohol' },
    { match: /\bvanilla extract\b|\b(alcohol|ethanol|ethyl alcohol)\b[^,]*\b(extract|flavou?r)|\b(extract|flavou?r)\b[^,]*\b(alcohol|ethanol)\b/,
      status: 'mushboohMinor', why: 'vanillaExtract', certOk: true },
    { match: /\b(alcohol|ethanol|ethyl alcohol)\b/, status: 'haram', why: 'ethanol' },

    // ---------- Blood and insects ----------
    { match: /\b(blood|plasma|blood plasma)\b/, status: 'haram', why: 'blood' },
    { match: /\b(carmine|cochineal|carminic acid|crimson lake|natural red 4|e ?120)\b/, status: 'haram', why: 'insect' },
    { match: /\b(shellac|confectioner'?s glaze|resinous glaze|e ?904)\b/, status: 'mushbooh', why: 'shellac', certOk: true },

    // ---------- Seafood (Hanafi) ----------
    { match: /\b(crabs?|lobsters?|clams?|oysters?|mussels?|scallops?|squid|calamari|octopus|crawfish|crayfish|langoustines?|cuttlefish|sea urchin|abalone|snails?|escargot|krill)\b/,
      unless: /\b(imitation crab|crab ?stick|surimi)\b|\boyster mushroom/, status: 'haram', why: 'shellfishHanafi' },
    { match: /\b(shrimps?|prawns?)\b/, status: 'mushbooh', why: 'shrimpDisputed' },
    { match: /\b(fish|anchov(y|ies)|tuna|salmon|cod|tilapia|sardines?|mackerel|pollock|haddock|herring|trout|halibut|catfish|surimi|imitation crab|bonito)\b/,
      status: 'halal', why: 'fish' },

    // ---------- Fats ----------
    { match: /\b(tallow|suet|animal fat|animal shortening|beef fat|chicken fat|mutton fat|dripping|schmaltz)\b/,
      status: 'mushbooh', why: 'animalFat', certOk: true, meatLike: true,
      context: [{ when: HALAL_WORD, status: 'mushbooh', why: 'halalMeat' }] },

    // ---------- Meat ----------
    { match: /\b(beef|chicken|turkey|lamb|mutton|goat|veal|duck|meat|poultry|venison|bison|broth|stock|bouillon|sausage|hot dog|frankfurter|bologna|jerky|gravy)\b/,
      unless: /\b(vegetable|veggie|mushroom|plant[- ]based|meatless|vegan) (broth|stock|bouillon|sausage|meat)\b|\b(no|without) meat\b/,
      status: 'mushbooh', why: 'meat', certOk: true, meatLike: true,
      context: [{ when: HALAL_WORD, status: 'mushbooh', why: 'halalMeat' }] },

    // ---------- Cheese-making ----------
    { match: /\b(microbial|vegetable|plant|non[- ]animal|fermentation[- ]produced|fungal) (rennet|enzymes?)\b/, status: 'halal', why: 'microbialRennet' },
    { match: /\brennet\b/, status: 'mushbooh', why: 'rennet', certOk: true,
      context: [{ when: /\b(pork|porcine|pig)\b/, status: 'haram', why: 'pork' }] },
    { match: /\b(enzymes?|pepsin|lipase|rennin|chymosin)\b/, status: 'mushbooh', why: 'enzymes', certOk: true,
      context: [{ when: /\b(pork|porcine|pig)\b/, status: 'haram', why: 'pork' }] },
    { match: /\bwhey\b/, status: 'mushboohMinor', why: 'whey', certOk: true },

    // ---------- Additives that can be animal-based ----------
    { match: /\bmono-?\s*(and|&)?\s*-?\s*di-?\s*glycerides\b|\bmonoglycerides\b|\bdiglycerides\b|\be ?47[01]\b/, status: 'mushbooh', why: 'eNumberAnimal', certOk: true,
      origins: ['vegetable oils (fine)', 'animal fat, sometimes pork'], context: [{ when: /\b(vegetable|soy|palm|plant|sunflower|canola)\b/, status: 'halal', why: 'eNumberSafe' }] },
    { match: /\be ?472[a-f]?\b|\b(datem|diacetyl tartaric acid esters?)\b/, status: 'mushbooh', why: 'eNumberAnimal', certOk: true,
      origins: ['vegetable oils (fine)', 'animal fat, sometimes pork'], context: [{ when: /\b(vegetable|soy|palm|plant)\b/, status: 'halal', why: 'eNumberSafe' }] },
    { match: /\b(glycerin|glycerine|glycerol|e ?422)\b/, status: 'mushbooh', why: 'eNumberAnimal', certOk: true,
      origins: ['vegetable oils (fine)', 'animal fat, sometimes pork'], context: [{ when: /\b(vegetable|plant|soy|palm)\b/, status: 'halal', why: 'eNumberSafe' }] },
    { match: /\b(sodium|calcium) stearoyl[- ]?(2[- ])?lactylate\b|\be ?48[12]\b/, status: 'mushbooh', why: 'eNumberAnimal', certOk: true,
      origins: ['vegetable oils (fine)', 'animal fat'] },
    { match: /\b(stearic acid|magnesium stearate|calcium stearate|e ?570|e ?572|e ?470[ab]?)\b/, status: 'mushbooh', why: 'eNumberAnimal', certOk: true,
      origins: ['vegetable oils (fine)', 'animal fat'], context: [{ when: /\b(vegetable|plant|palm)\b/, status: 'halal', why: 'eNumberSafe' }] },
    { match: /\b(polysorbate ?\d*|sorbitan \w+|e ?43[2-6]|e ?49[1-5])\b/, status: 'mushbooh', why: 'eNumberAnimal', certOk: true,
      origins: ['vegetable fatty acids (fine)', 'animal fat'] },
    { match: /\b(disodium (inosinate|guanylate|5'?-?ribonucleotides)|e ?6(27|31|35))\b/, status: 'mushbooh', why: 'eNumberAnimal', certOk: true,
      origins: ['yeast or tapioca fermentation (fine)', 'fish (fine)', 'meat, sometimes pork'] },
    { match: /\b(l-?cysteine|cysteine|e ?920)\b/, status: 'mushbooh', why: 'cysteine', certOk: true },
    { match: /\b(bone phosphate|bone char|e ?542)\b/, status: 'mushbooh', why: 'boneChar', certOk: true },
    { match: /\b(vegetable carbon|e ?153)\b/, status: 'mushboohMinor', why: 'boneChar', certOk: true },
    { match: /\b(lecithin|e ?322)\b/, status: 'halal', why: 'eNumberSafe', origins: ['soy or sunflower (fine)', 'eggs (fine)'] },

    // ---------- Flavors ----------
    { match: /\b(natural (and artificial )?flavou?rs?|natural flavou?ring|flavou?rings?|natural smoke flavou?r)\b/, unless: /\bsmoke\b/,
      status: 'mushboohMinor', why: 'naturalFlavor', certOk: true },
    { match: /\bartificial flavou?rs?\b|\bsmoke flavou?r(ing)?\b|\bnatural smoke\b/, status: 'halal', why: 'plain' }
];

// Common harmless ingredients. If an ingredient matches this and no rule
// above, it's halal without needing a special reason.
const SAFE_WORDS = new RegExp('\\b(' + [
    'water', 'salt', 'sea salt', 'sugar', 'cane sugar', 'brown sugar', 'dextrose', 'fructose', 'glucose', 'sucrose', 'maltodextrin', 'molasses', 'honey', 'syrup',
    'flour', 'wheat', 'rice', 'corn', 'oats?', 'barley', 'rye', 'starch', 'cornstarch', 'semolina', 'bran', 'germ', 'gluten', 'malt', 'malted barley',
    'oil', 'oils', 'canola', 'soybean', 'palm', 'sunflower', 'safflower', 'olive', 'coconut', 'cottonseed', 'peanut', 'butter', 'margarine', 'shortening',
    'milk', 'skim milk', 'cream', 'buttermilk', 'yogurt', 'casein', 'caseinate', 'lactose', 'milkfat', 'nonfat milk', 'eggs?', 'egg whites?', 'egg yolks?', 'cheese cultures?', 'cultures?', 'cultured',
    'yeast', 'baking soda', 'baking powder', 'sodium bicarbonate', 'leavening', 'ammonium bicarbonate',
    'acid', 'citric acid', 'ascorbic acid', 'lactic acid', 'malic acid', 'acetic acid', 'phosphoric acid', 'fumaric acid', 'tartaric acid',
    'vitamins?', 'niacin', 'riboflavin', 'thiamine?', 'thiamin mononitrate', 'folic acid', 'iron', 'reduced iron', 'zinc', 'calcium', 'potassium', 'sodium', 'magnesium', 'phosphate', 'sulfate', 'chloride', 'carbonate', 'oxide',
    'gum', 'gums', 'xanthan', 'guar', 'gum arabic', 'acacia', 'locust bean', 'gellan', 'cellulose', 'methylcellulose',
    'cocoa', 'cacao', 'chocolate', 'coffee', 'tea', 'vanilla', 'vanillin', 'cinnamon', 'pepper', 'paprika', 'turmeric', 'spices?', 'herbs?', 'garlic', 'onion', 'ginger', 'mustard', 'celery', 'parsley', 'basil', 'oregano', 'cumin', 'nutmeg', 'chili', 'chilli', 'seasoning',
    'tomato', 'tomatoes', 'potato', 'potatoes', 'beans?', 'peas?', 'lentils?', 'chickpeas?', 'soy', 'soya', 'tofu', 'nuts?', 'almonds?', 'cashews?', 'peanuts?', 'walnuts?', 'pecans?', 'hazelnuts?', 'pistachios?', 'seeds?', 'sesame',
    'fruit', 'fruits', 'juice', 'concentrate', 'puree', 'apple', 'banana', 'strawberr(y|ies)', 'raisins?', 'dates?', 'lemon', 'lime', 'orange', 'carrots?', 'spinach', 'vegetables?', 'mushrooms?', 'peppers?',
    'caramel color', 'annatto', 'beta[- ]carotene', 'paprika extract', 'turmeric extract', 'beet', 'color', 'colour', 'red 40', 'yellow 5', 'yellow 6', 'blue 1', 'blue 2', 'red 3', 'titanium dioxide',
    'sodium benzoate', 'potassium sorbate', 'sorbic acid', 'calcium propionate', 'tocopherols?', 'rosemary extract', 'bht', 'bha', 'tbhq', 'sodium nitrite', 'msg', 'monosodium glutamate', 'yeast extract', 'autolyzed yeast',
    'soy sauce', 'tamari', 'sauce', 'spice', 'extractives', 'lecithin', 'emulsifier', 'stabilizer', 'thickener', 'preservative', 'antioxidant', 'sweetener', 'sucralose', 'aspartame', 'stevia', 'acesulfame', 'carbonated water', 'caffeine', 'pasta', 'noodles', 'bread', 'crumbs'
].join('|') + ')\\b');

// "Free-from" promises to strip out before checking.
const NEGATION_PATTERNS = [
    /\b(pork|alcohol|gelatine?|lard|meat|animal|porcine)[- ]free\b/gi,
    /\b(no|without|free (of|from)|contains no|does not contain|zero|0%) (added )?(pork|alcohol|gelatine?|lard|meat|animal (products|ingredients|fat)|ethanol)\b/gi,
    /\bnon[- ]?alcoholic\b(?!\s+(beer|wine|champagne|sparkling|cider))/gi,
    /\balcohol[- ]free\b(?!\s+(beer|wine|champagne|sparkling|cider))/gi
];

// "Not certified halal" and similar must never count as a certification.
const NOT_CERT_PATTERN = /\b(not|non|no|isn'?t|without)[- ](certified[- ])?halal([- ]certified)?\b/gi;

// Only HMS is treated as covering meat (hand slaughter only). Other halal
// logos clear doubts about additives and flavors, but not about meat or
// gelatin, because they allow stunning or publish no hand-slaughter rule.
const ZABIHA_CERT_PATTERN = /\b(hms|halal monitoring)\b/i;

const CERT_PATTERNS = /\b(certified halal|halal[- ]certified|halal certification|halal certificate|halal approved|ifanca|crescent[- ]m|isna halal|isa halal|hfsaa|hms|hms certified|halal monitoring|american halal foundation|ahf halal|halal food council)\b/i;

/**
 * Split a label into top-level ingredients. Text inside (brackets) or
 * [square brackets] stays attached to the ingredient before it.
 * "chocolate (sugar, cocoa butter), salt" -> ["chocolate (sugar, cocoa butter)", "salt"]
 */
function splitIngredients(text) {
    const parts = [];
    let depth = 0;
    let current = '';
    for (const ch of text) {
        if (ch === '(' || ch === '[' || ch === '{') depth++;
        if (ch === ')' || ch === ']' || ch === '}') depth = Math.max(0, depth - 1);
        if (depth === 0 && (ch === ',' || ch === ';' || ch === '\n' || ch === '•' || ch === '·')) {
            parts.push(current);
            current = '';
        } else {
            current += ch;
        }
    }
    parts.push(current);

    return parts
        .flatMap(p => p.split(/\.\s+(?=[a-z])/i)) // "...salt. contains: milk" -> two parts
        .map(p => p
            .replace(/^\s*(ingredients?|contains|may contain|made with|less than)\s*:?/i, '')
            .replace(/\b(contains )?(\d+(\.\d+)?%|two percent) or less of( the following)?:?/gi, '')
            .replace(/\band\/or\b/gi, ',')
            .trim()
            .replace(/[.*†‡]+$/g, '')
            .trim())
        .flatMap(p => (/^[^()]*,/.test(p) ? p.split(',') : [p]))
        .map(p => p.replace(/^[\s.:;,-]+/, '').replace(/^(and|or)\s+/i, '').trim())
        .filter(p => p.length > 0 && /[a-z0-9]/i.test(p));
}

/**
 * Check one ingredient (lowercase text, may include brackets).
 * Returns { term, status, why, sources }.
 */
function checkOneIngredient(raw, certified, inherited = '') {
    // "inherited" carries words like "halal" from a parent ingredient down to
    // its sub-ingredients: "halal beef pepperoni (beef, salt)".
    const text = (raw.toLowerCase().replace(/\s+/g, ' ').trim() + ' ' + inherited).trim();
    // Name before any bracket, used for display.
    // Keep short notes like "(fish)" in the name; drop long sub-lists.
    const name = (/[([{][^)\]}]*,/.test(raw) ? raw.replace(/[([{].*$/s, '').trim() : raw.trim()) || raw.trim();

    // If the brackets hold a list of sub-ingredients, check each one and
    // take the worst. "chocolate (sugar, cocoa butter, milk)".
    const inner = text.match(/[([{](.*)[)\]}]/s);
    if (inner && /,/.test(inner[1])) {
        const subParts = splitIngredients(inner[1]);
        const outerName = raw.replace(/[([{].*$/s, '').trim();
        const passDown = HALAL_WORD.test(outerName.toLowerCase()) ? '(halal)' : '';
        const results = [checkOneIngredient(outerName, certified, inherited),
            ...subParts.map(s => checkOneIngredient(s, certified, passDown || inherited))]
            .filter(r => r.status !== 'unknown' || r.term === name);
        return worstOf(results);
    }

    let best = null;
    for (const rule of RULES) {
        if (!rule.match.test(text)) continue;
        if (rule.unless && rule.unless.test(text)) continue;

        let status = rule.status;
        let why = rule.why;
        if (rule.context) {
            const hit = rule.context.find(c => c.when.test(text));
            if (hit) { status = hit.status; why = hit.why; }
        }
        let clearedByCert = false;
        if (certified && rule.certOk && (status === 'mushbooh' || status === 'mushboohMinor')
            && (!rule.meatLike || certified === 'zabiha')) {
            status = 'halal';
            clearedByCert = true;
        }
        const candidate = { term: name, status, why, origins: rule.origins || null, clearedByCert, meatLike: Boolean(rule.meatLike), isMeat: MEAT_REASONS.has(why) || MEAT_REASONS.has(rule.why) };
        if (rule.final) return candidate;
        if (!best || SEVERITY[candidate.status] > SEVERITY[best.status]) best = candidate;
    }
    if (best) return best;

    // Not covered by a rule. Is it in the ingredient database?
    const plainName = text.replace(/[([{].*$/s, '').trim();
    const entry = typeof IngredientDB !== 'undefined' ? IngredientDB.lookup(plainName) : null;
    if (entry) {
        let status = entry.status;
        let clearedByCert = false;
        const meatLike = entry.category === 'meat and poultry' || /gelatin/.test(entry.category) || entry.status === 'conditional';
        if (certified && (status === 'mushbooh' || status === 'conditional') && (!meatLike || certified === 'zabiha')) {
            status = 'halal'; clearedByCert = true;
        }
        return {
            term: name, status, why: 'db', reason: entry.why, details: entry.details || '',
            refs: entry.sources || [], origins: null, clearedByCert, meatLike,
            isMeat: entry.category === 'meat and poultry'
        };
    }

    // Is it a common harmless ingredient?
    if (SAFE_WORDS.test(text)) {
        return { term: name, status: 'halal', why: 'plain', origins: null };
    }

    return { term: name, status: 'unknown', why: 'unknown', origins: null };
}

function worstOf(results) {
    return results.reduce((a, b) => (SEVERITY[b.status] > SEVERITY[a.status] ? b : a));
}

/**
 * Check a full ingredient label. Returns:
 * { verdict, badge, summary, notes[], items[] }
 * verdict is one of halal | haram | mushbooh | unknown (used for colors).
 */
function checkIngredientLabel(labelText) {
    let text = (labelText || '').replace(/\s+/g, ' ').trim();
    // ALL-CAPS labels are hard to read, so show them in lowercase.
    if (text === text.toUpperCase()) text = text.toLowerCase();
    if (!text) {
        return { verdict: 'unknown', badge: 'Nothing to check', summary: EXPLAIN.verdict.empty, notes: [], items: [] };
    }

    const notes = [];

    // 1. Strip "free-from" promises.
    const negations = [];
    for (const pattern of NEGATION_PATTERNS) {
        text = text.replace(pattern, (m) => { negations.push(m); return ' '; });
    }
    if (negations.length) notes.push(EXPLAIN.notes.negation([...new Set(negations)]));

    // 2. Halal certification mentioned? ("not certified halal" doesn't count.)
    let saysNotCertified = false;
    text = text.replace(NOT_CERT_PATTERN, () => { saysNotCertified = true; return ' '; });
    if (saysNotCertified) notes.push(EXPLAIN.notes.notCertified);
    const certMatch = text.match(CERT_PATTERNS);
    // false, 'zabiha' (HMS: covers meat too) or 'other' (covers additives only)
    const certified = certMatch ? (ZABIHA_CERT_PATTERN.test(text) ? 'zabiha' : 'other') : false;
    if (certified) {
        notes.push(EXPLAIN.notes.certified(certMatch[0]));
        if (certified === 'other') notes.push(EXPLAIN.notes.certNotForMeat);
        // Remove the certification phrase so "halal" doesn't become an ingredient.
        text = text.replace(/[^,.;]*\b(certified halal|halal[- ]certified|halal certification|halal certificate)\b[^,.;]*/gi, ' ');
    }

    // 3 + 4. Split and check each ingredient.
    const items = splitIngredients(text)
        // Drop the certification sentence itself ("Certified by HMS ...").
        .filter(part => !(certified && (CERT_PATTERNS.test(part) || /^certified\b/i.test(part))))
        .map(part => {
        const result = checkOneIngredient(part, certified);
        const template = EXPLAIN.reasons[result.why] || EXPLAIN.reasons.unknown;
        result.explanation = fillTemplate(template, {
            term: result.term,
            origins: result.origins ? result.origins.join(', ') : '',
            reason: result.reason || ''
        });
        if (result.details) result.explanation += ' ' + result.details;
        if (result.clearedByCert) result.explanation = EXPLAIN.notes.coveredByCert + ' ' + result.explanation;
        if (!result.refs) result.refs = REASON_REFS[result.why] || [];
        return result;
    });

    // Remove exact duplicates (same name + status).
    const seen = new Set();
    const unique = items.filter(i => {
        const key = i.term.toLowerCase() + '|' + i.status;
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
    });

    // 5. Overall verdict.
    const haram = unique.filter(i => i.status === 'haram');
    const doubtful = unique.filter(i => i.status === 'mushbooh' || i.status === 'conditional');
    const minor = unique.filter(i => i.status === 'mushboohMinor');
    const unknown = unique.filter(i => i.status === 'unknown');
    const known = unique.length - unknown.length;

    if (certified && haram.length) notes.push(EXPLAIN.notes.conflict);
    if (certified && unique.some(i => i.clearedByCert)) notes.push(EXPLAIN.verdict.certifiedUpgrade);

    let verdict, badge, summary;
    if (haram.length) {
        verdict = 'haram'; badge = 'Haram';
        summary = EXPLAIN.verdict.haram(haram.map(i => i.term));
    } else if (doubtful.length && doubtful.every(i => i.isMeat)) {
        verdict = 'mushbooh'; badge = 'Needs zabiha certification';
        summary = EXPLAIN.verdict.meat(doubtful.map(i => i.term));
    } else if (doubtful.length) {
        verdict = 'mushbooh'; badge = 'Mushbooh';
        summary = EXPLAIN.verdict.mushbooh(doubtful.map(i => i.term));
    } else if (minor.length) {
        verdict = 'mushbooh'; badge = 'Probably fine (minor doubt)';
        summary = EXPLAIN.verdict.mushboohMinor(minor.map(i => i.term));
    } else if (known === 0) {
        verdict = 'unknown'; badge = 'Unknown';
        summary = 'We didn\'t recognize any of these ingredients, so we can\'t give an answer. Try checking them one at a time, or look for a halal symbol.';
    } else if (unknown.length) {
        verdict = 'halal'; badge = 'Likely Halal';
        summary = EXPLAIN.verdict.likelyHalal(unknown.map(i => i.term));
    } else {
        verdict = 'halal'; badge = 'Halal';
        summary = EXPLAIN.verdict.halal();
    }

    // HMS covered the meat or gelatin: say "likely", matching the places list.
    if (verdict === 'halal' && certified === 'zabiha' && unique.some(i => i.clearedByCert && i.meatLike)) {
        badge = 'Likely zabiha (HMS)';
        summary = EXPLAIN.verdict.hmsMeat;
    }

    // Sort worst first so the important items are at the top.
    unique.sort((a, b) => SEVERITY[b.status] - SEVERITY[a.status]);

    return { verdict, badge, summary, notes, items: unique, certified, hasMeat: unique.some(i => i.isMeat && i.status !== 'haram') };
}

// Let Node load this file for tests.
if (typeof module !== 'undefined') {
    module.exports = { checkIngredientLabel, splitIngredients, checkOneIngredient };
}
