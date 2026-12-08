// EXPLANATION TEMPLATES
// Every answer on the site explains "why" in plain, friendly words.
// The wording lives here, in one place, so it's easy to change the app's
// "voice" without touching any logic. No AI model is used: these are
// fill-in-the-blank sentences. {term} is replaced with the word we found.
//
// Standard: US, zabiha, Hanafi rulings.

const EXPLAIN = {
    // ---------- Reasons for single ingredients ----------
    reasons: {
        pork: 'Pork and anything made from pigs is clearly haram. The Quran names it directly (2:173).',
        porkHidden: '"{term}" is almost always made from pork in the US, so treat it as haram unless the label says it is beef, turkey or halal.',
        alcohol: '"{term}" is an alcoholic drink. Wine, beer and other intoxicants are haram (Quran 5:90).',
        cookingAlcohol: '"{term}" is cooked with or made from alcohol (like wine or rice wine), so it is treated as haram.',
        ethanol: 'The label lists alcohol as an ingredient. Added alcohol is haram.',
        blood: 'Blood is haram. The Quran names it directly (2:173).',
        insectFood: '"{term}" is made from insects. In the Hanafi school, insects are not eaten (locusts are the only exception).',
        dealcoholized: '"{term}" is beer or wine with the alcohol taken out. Many still have up to 0.5% alcohol. Some Hanafi scholars allow drinks where the alcohol is too small to intoxicate, others say to avoid anything made to imitate an intoxicant. Versions that say 0.0% are the safest.',
        insect: '"{term}" is a red color made from crushed insects. Under Hanafi rulings, eating insects (other than locusts) is not allowed.',
        shellfishHanafi: '"{term}" is shellfish. Under Hanafi rulings, the only sea food allowed is fish, so crab, lobster, clams, oysters, squid and similar are not allowed.',
        shrimpDisputed: 'Shrimp ("{term}") is a special case. Hanafi scholars disagree about shrimp: some say it counts as fish (allowed), others say it does not. Follow your own scholar here.',
        fish: '"{term}" comes from fish. All fish are halal, including under Hanafi rulings.',
        fishGelatin: '"{term}" is made from fish, and all fish are halal. Good news: this one is fine.',
        porkGelatin: '"{term}" is made from pork, so it is haram.',
        gelatinUnknown: 'Gelatin is made from animal skin and bones. In the US it usually comes from pigs, and the label doesn\'t say which animal. Treat it as doubtful unless it says fish gelatin or the product is zabiha-certified.',
        beefGelatin: '"{term}" is from cows, but almost all US beef gelatin comes from animals that were not slaughtered the zabiha way. It is doubtful unless it is halal-certified.',
        kosherGelatin: '"{term}" is kosher, which rules out pork, but kosher slaughter is not zabiha. It could be fish (fine) or beef (doubtful). Check with the maker.',
        plantGelling: '"{term}" comes from plants or seaweed, so it is halal.',
        collagen: '"{term}" is made from animal skin or bones, like gelatin. Unless it says fish or halal-certified, its source is doubtful.',
        meat: '"{term}" is meat. Under the zabiha standard, meat is only halal if a Muslim slaughtered it by hand, saying God\'s name. Most meat in US packaged food is not zabiha, so treat this as doubtful unless the product is zabiha-certified.',
        halalMeat: '"{term}" is described as halal, but an ingredient list doesn\'t say who certified it or whether the animal was hand-slaughtered without stunning. Check the logo on the package: some halal certifiers allow machine slaughter or stunning.',
        animalFat: '"{term}" is fat from an animal, and the label doesn\'t say which animal or how it was slaughtered. It is doubtful unless certified.',
        lard: '"{term}" is pork fat, so it is haram.',
        rennet: '"{term}" is used to make cheese. It can come from a calf\'s stomach, from microbes, or from plants. Abu Hanifa held that rennet from a non-zabiha animal is still pure, so many Hanafi scholars allow it, but it is listed as doubtful here because the source isn\'t shown and could be pork.',
        microbialRennet: '"{term}" is made by microbes or plants, not animals, so it is halal.',
        enzymes: '"{term}" can be made from microbes, plants or animals (sometimes pigs). The label doesn\'t say which. Many Hanafi scholars allow cheese enzymes from non-zabiha animals, but it is still listed as doubtful.',
        whey: '"{term}" is a milk product made during cheese-making, so it can involve animal rennet. Most Hanafi scholars allow it, so this is only a minor doubt.',
        naturalFlavor: '"{term}" is a catch-all name. It is usually plant-based, but in rare cases it can include animal ingredients or an alcohol carrier. This is a minor doubt; a halal-certified product removes it.',
        vanillaExtract: '"{term}" is made by soaking vanilla in alcohol. Many Hanafi scholars (such as Mufti Taqi Usmani) allow small amounts of non-grape alcohol used this way, since it can\'t make anyone drunk, but some avoid it. It is listed as a minor doubt.',
        eNumberAnimal: '"{term}" is an additive that can come from plants or from animals, sometimes pigs. The label doesn\'t say which. Possible sources: {origins}.',
        eNumberSafe: '"{term}" is an additive that comes from plant, mineral or man-made sources. Possible sources: {origins}.',
        shellac: '"{term}" (shellac) is a coating made from a resin that lac insects produce. Scholars differ on it, so it is listed as doubtful.',
        boneChar: '"{term}" can be made from animal bones. It is doubtful unless the maker says it is plant-based.',
        cysteine: '"{term}" is used in bread. It can be made from human hair, duck feathers or by fermentation. Unless it says plant-based or fermented, it is doubtful.',
        vinegar: '"{term}" is vinegar. Even wine vinegar is halal, because the wine has fully turned into vinegar and can no longer intoxicate.',
        nonAlcoholic: '"{term}" sounds like a drink but has no alcohol (like root beer or ginger beer), so it is fine.',
        sugarAlcohol: '"{term}" is a "sugar alcohol", which is a sweetener, not a drinking alcohol. It is halal.',
        plain: '"{term}" comes from plants, minerals, milk or eggs, or is made in a lab, so it is halal.',
        db: '{reason}',
        unknown: 'We don\'t have "{term}" in our list yet. It is probably a plant or chemical ingredient, but we can\'t say for sure.'
    },

    // ---------- Whole-label summaries ----------
    verdict: {
        haram: (bad) => `Sorry, this one is a no. It contains ${listWords(bad)}, which ${bad.length === 1 ? 'is' : 'are'} haram.`,
        mushbooh: (doubts) => `Not sure about this one. Nothing is clearly haram, but ${listWords(doubts)} could come from a haram source. Look for a halal certification, or ask the company.`,
        mushboohMinor: (doubts) => `Probably fine, but with a small doubt. ${capitalize(listWords(doubts))} ${doubts.length === 1 ? 'is' : 'are'} usually harmless, and only rarely comes from an animal or alcohol. If you want to be extra careful, look for a halal symbol.`,
        meat: (meats) => `Halal only if the meat is zabiha. ${capitalize(listWords(meats))} ${meats.length === 1 ? 'is' : 'are'} fine to eat only if a Muslim slaughtered the animal by hand, saying God's name, with no stunning. An ingredient list can't tell us that, so look for a trusted zabiha certification.`,
        hmsMeat: 'Looks good. The label shows HMS certification, and HMS only certifies hand-slaughtered meat. HMS hasn\'t published a written "no stunning" rule, so this is "likely zabiha" rather than fully confirmed.',
        halal: () => 'Good news! Every ingredient we found is halal.',
        likelyHalal: (unknown) => `Looks good! Nothing we know of is haram or doubtful. We didn't recognize ${listWords(unknown)}, so give ${unknown.length === 1 ? 'that one' : 'those'} a quick look.`,
        certifiedUpgrade: 'Items marked "Covered by the halal certification" were doubtful, but the certification on the label settles them.',
        empty: 'Paste an ingredient list (like the one on the back of a package) and I\'ll check every part of it.'
    },

    notes: {
        negation: (phrases) => `The label says "${phrases.join('", "')}". That's a promise that something is NOT in the food, so it doesn't count as a warning.`,
        certified: (phrase) => `We spotted "${phrase}" on the label, which means a halal certifier checked it.`,
        notCertified: 'The label says it is NOT halal-certified, so nothing here is covered by a certification.',
        certNotForMeat: 'That certification covers doubts about additives and flavors. It doesn\'t settle meat or gelatin, because many halal certifiers allow stunning or machine slaughter. Only HMS (hand slaughter only) is counted for meat here.',
        coveredByCert: 'Covered by the halal certification on the label.',
        conflict: 'Heads up: the label mentions halal certification but also lists something haram. That doesn\'t add up, so double-check the package.'
    },

    // ---------- Packaged meat ----------
    // The brand list and logo list (data/meat-brands/*.csv) give each row a
    // "verdict". This is how each verdict is colored and explained.
    meatVerdicts: {
        likely_zabiha: { color: 'halal', explain: 'HMS only certifies meat that a Muslim slaughtered by hand. HMS hasn\'t published a written "no stunning" rule, so this is "likely zabiha" rather than fully confirmed.' },
        zabiha_may_stun: { color: 'mushbooh', explain: 'Hand-slaughtered by a Muslim, but this certifier allows some stunning. Hanafi scholars say to avoid stunned meat when you can\'t check, so this is doubtful.' },
        check_label: { color: 'mushbooh', explain: 'Only some of this brand\'s products are zabiha. Check this exact package for an HMS logo, or for words like "mechanically slaughtered", which means it is not zabiha.' },
        not_confirmed: { color: 'mushbooh', explain: 'This is sold as halal, but we couldn\'t find a published rule that the animals are hand-slaughtered with no stunning. It may be fine, but zabiha isn\'t confirmed.' },
        not_zabiha: { color: 'haram', explain: 'This certifier or brand allows machine slaughter or stunning, so it doesn\'t meet the zabiha standard this site follows.' },
        not_certified: { color: 'haram', explain: 'This certification was revoked, expired or cancelled.' },
        no_logo: { color: 'mushbooh', label: 'Not confirmed: meat needs certification', explain: 'Without a trusted halal logo there\'s no way to know how the animal was slaughtered, and most US meat is not zabiha. Treat it as not halal unless you can confirm otherwise.' }
    },

    foods: {
        notFound: (code) => `We couldn't find barcode ${code} in our product list or on Open Food Facts. Type the ingredients from the package into the Ingredients section instead.`,
        noIngredients: 'We found the product, but it has no ingredient list in our data. Check the package and paste the ingredients into the Ingredients section.',
        offTagged: 'An Open Food Facts volunteer tagged this package as having a halal label. That isn\'t a certification check, so look at the logo yourself.',
        askLogo: 'This product contains meat. The ingredient list can\'t tell us if it\'s zabiha, so the halal logo decides. Which halal logo do you see on the package?',
        brandListed: (brand, note) => `We know this brand: ${brand}. ${note}`,
        outdated: 'Recipes change. If the package in your hand lists different ingredients, trust the package.'
    },

    // ---------- Restaurants ----------
    places: {
        'Likely zabiha (unconfirmed)': 'Certified by HMS, which only certifies hand-slaughtered meat. HMS hasn\'t publicly written down a "no stunning" rule, so it\'s marked "likely" rather than "confirmed".',
        'Hand-slaughtered, may use reversible stunning (doubtful under Hanafi rules)': 'Certified by HFSAA, which requires hand slaughter by a Muslim, but allows a reversible stun "where necessary". Under Hanafi rulings, stunned meat is best avoided when you can\'t check, so this is doubtful.',
        'Claims zabiha certification (not verified)': 'This business told New York State it has zabiha certification, but we couldn\'t find it on the certifier\'s own list.',
        'Halal claimed, zabiha not confirmed': 'This business registered as halal with New York State. The state doesn\'t check these claims, and nothing says the meat is zabiha.',
        'Not currently certified': 'This place used to be certified, but its certificate was revoked, suspended, cancelled, expired or not renewed. Ask the place directly before eating there.'
    }
};

// A certificate whose end date has passed since our last monthly check.
EXPLAIN.placesExpired = (date, checked) => `This place's certificate ended on ${date}, after we last checked the list (${checked}). It may have been renewed, so tap the link to see the certifier's current page before you go.`;

function listWords(words) {
    const quoted = [...new Set(words)].map(w => `"${w}"`);
    if (quoted.length <= 1) return quoted.join('');
    if (quoted.length === 2) return quoted.join(' and ');
    return quoted.slice(0, -1).join(', ') + ' and ' + quoted[quoted.length - 1];
}

function capitalize(s) {
    return s.charAt(0).toUpperCase() + s.slice(1);
}

function fillTemplate(template, values) {
    return template.replace(/\{(\w+)\}/g, (_, key) => (values[key] !== undefined ? values[key] : ''));
}
