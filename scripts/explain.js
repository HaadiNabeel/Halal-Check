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
        insect: '"{term}" is a red color made from crushed insects. Under Hanafi rulings, eating insects (other than locusts) is not allowed.',
        shellfishHanafi: '"{term}" is shellfish. Under Hanafi rulings, the only sea food allowed is fish, so crab, lobster, clams, oysters, squid and similar are not allowed.',
        shrimpDisputed: 'Shrimp ("{term}") is a special case. Hanafi scholars disagree about shrimp: some say it counts as fish (allowed), others say it does not. Follow your own scholar here.',
        fish: '"{term}" comes from fish. All fish are halal, including under Hanafi rulings.',
        fishGelatin: '"{term}" is made from fish, and all fish are halal. Good news: this one is fine.',
        porkGelatin: '"{term}" is made from pork, so it is haram.',
        gelatinUnknown: 'Gelatin is made from animal skin and bones. In the US it usually comes from pigs, and the label doesn\'t say which animal. Treat it as doubtful unless it says fish gelatin or the product is halal-certified.',
        beefGelatin: '"{term}" is from cows, but almost all US beef gelatin comes from animals that were not slaughtered the zabiha way. It is doubtful unless it is halal-certified.',
        kosherGelatin: '"{term}" is kosher, which rules out pork, but kosher slaughter is not zabiha. It could be fish (fine) or beef (doubtful). Check with the maker.',
        plantGelling: '"{term}" comes from plants or seaweed, so it is halal.',
        collagen: '"{term}" is made from animal skin or bones, like gelatin. Unless it says fish or halal-certified, its source is doubtful.',
        meat: '"{term}" is meat. Under the zabiha standard, meat is only halal if a Muslim slaughtered it by hand, saying God\'s name. Most meat in US packaged food is not zabiha, so treat this as doubtful unless the product is halal-certified.',
        halalMeat: '"{term}" is labeled halal or zabiha, so the meat itself should be fine. Check who certified it if you want to be sure it was hand-slaughtered without stunning.',
        animalFat: '"{term}" is fat from an animal, and the label doesn\'t say which animal or how it was slaughtered. It is doubtful unless certified.',
        lard: '"{term}" is pork fat, so it is haram.',
        rennet: '"{term}" is used to make cheese. It can come from a calf\'s stomach, from microbes, or from plants. Abu Hanifa held that rennet from a non-zabiha animal is still pure, so many Hanafi scholars allow it, but it is listed as doubtful here because the source isn\'t shown and could be pork.',
        microbialRennet: '"{term}" is made by microbes or plants, not animals, so it is halal.',
        enzymes: '"{term}" can be made from microbes, plants or animals (sometimes pigs). The label doesn\'t say which. Many Hanafi scholars allow cheese enzymes from non-zabiha animals, but it is still listed as doubtful.',
        whey: '"{term}" is a milk product made during cheese-making, so it can involve animal rennet. Most Hanafi scholars allow it, so this is only a minor doubt.',
        naturalFlavor: '"{term}" is a catch-all name. It is usually plant-based, but in rare cases it can include animal ingredients or an alcohol carrier. This is a minor doubt; a halal-certified product removes it.',
        vanillaExtract: '"{term}" is made by soaking vanilla in alcohol. Many Hanafi scholars (such as Mufti Taqi Usmani) allow small amounts of non-grape alcohol used this way, since it can\'t make anyone drunk, but some avoid it. It is listed as a minor doubt.',
        eNumberAnimal: '"{term}" is an additive that can come from plants or from animals, sometimes pigs. The label doesn\'t say which. Possible sources: {sources}.',
        eNumberSafe: '"{term}" is an additive that comes from plant, mineral or man-made sources. Possible sources: {sources}.',
        shellac: '"{term}" (shellac) is a coating made from a resin that lac insects produce. Scholars differ on it, so it is listed as doubtful.',
        boneChar: '"{term}" can be made from animal bones. It is doubtful unless the maker says it is plant-based.',
        cysteine: '"{term}" is used in bread. It can be made from human hair, duck feathers or by fermentation. Unless it says plant-based or fermented, it is doubtful.',
        vinegar: '"{term}" is vinegar. Even wine vinegar is halal, because the wine has fully turned into vinegar and can no longer intoxicate.',
        nonAlcoholic: '"{term}" sounds like a drink but has no alcohol (like root beer or ginger beer), so it is fine.',
        sugarAlcohol: '"{term}" is a "sugar alcohol", which is a sweetener, not a drinking alcohol. It is halal.',
        plain: '"{term}" comes from plants, minerals, milk or eggs, or is made in a lab, so it is halal.',
        halalDb: '{reason}',
        unknown: 'We don\'t have "{term}" in our list yet. It is probably a plant or chemical ingredient, but we can\'t say for sure.'
    },

    // ---------- Whole-label summaries ----------
    verdict: {
        haram: (bad) => `Sorry, this one is a no. It contains ${listWords(bad)}, which ${bad.length === 1 ? 'is' : 'are'} haram.`,
        mushbooh: (doubts) => `Not sure about this one. Nothing is clearly haram, but ${listWords(doubts)} could come from a haram source. Look for a halal certification, or ask the company.`,
        mushboohMinor: (doubts) => `Probably fine, but with a small doubt. ${capitalize(listWords(doubts))} ${doubts.length === 1 ? 'is' : 'are'} usually harmless, and only rarely comes from an animal or alcohol. If you want to be extra careful, look for a halal symbol.`,
        halal: () => 'Good news! Every ingredient we found is halal.',
        likelyHalal: (unknown) => `Looks good! Nothing we know of is haram or doubtful. We didn't recognize ${listWords(unknown)}, so give ${unknown.length === 1 ? 'that one' : 'those'} a quick look.`,
        certifiedUpgrade: 'The label mentions a halal certification, so doubtful items like meat, gelatin or flavors are covered by it. Check that the certifier follows zabiha (hand slaughter, no stunning) if that matters to you.',
        empty: 'Paste an ingredient list (like the one on the back of a package) and I\'ll check every part of it.'
    },

    notes: {
        negation: (phrases) => `The label says "${phrases.join('", "')}". That's a promise that something is NOT in the food, so it doesn't count as a warning.`,
        certified: (phrase) => `We spotted "${phrase}" on the label, which means a halal certifier checked it.`,
        conflict: 'Heads up: the label mentions halal certification but also lists something haram. That doesn\'t add up, so double-check the package.'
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
