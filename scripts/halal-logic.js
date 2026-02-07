// Halal Food Database
const halalDatabase = {
    // Halal Foods
    halal: {
        // Fruits & Vegetables
        'apple': { reason: 'All fruits are naturally halal and permissible to consume.' },
        'banana': { reason: 'All fruits are naturally halal and permissible to consume.' },
        'orange': { reason: 'All fruits are naturally halal and permissible to consume.' },
        'grape': { reason: 'Fresh grapes are halal. Note: Wine made from grapes is haram.' },
        'strawberry': { reason: 'All berries and fruits are naturally halal.' },
        'carrot': { reason: 'All vegetables are naturally halal and permissible.' },
        'broccoli': { reason: 'All vegetables are naturally halal and permissible.' },
        'spinach': { reason: 'All vegetables are naturally halal and permissible.' },
        'tomato': { reason: 'All vegetables are naturally halal and permissible.' },
        'potato': { reason: 'All vegetables are naturally halal and permissible.' },
        
        // Grains & Legumes
        'rice': { reason: 'All grains are halal and form a staple of halal diets.' },
        'wheat': { reason: 'All grains are halal and permissible to consume.' },
        'bread': { reason: 'Bread made from halal ingredients is permissible.' },
        'pasta': { reason: 'Plain pasta made from wheat and water is halal.' },
        'lentils': { reason: 'All legumes and pulses are naturally halal.' },
        'chickpeas': { reason: 'All legumes and pulses are naturally halal.' },
        'beans': { reason: 'All types of beans are naturally halal.' },
        
        // Dairy
        'milk': { reason: 'Milk from halal animals (cows, goats, sheep) is permissible.' },
        'cheese': { reason: 'Cheese is halal if made with microbial or vegetable rennet. Check for animal rennet source.' },
        'yogurt': { reason: 'Plain yogurt from halal milk sources is permissible.' },
        'butter': { reason: 'Butter from halal milk sources is permissible.' },
        
        // Proteins
        'chicken': { reason: 'Chicken is halal when slaughtered according to Islamic law (Zabiha/Dhabiha).' },
        'beef': { reason: 'Beef is halal when the animal is slaughtered according to Islamic law (Zabiha).' },
        'lamb': { reason: 'Lamb is halal when slaughtered according to Islamic law (Zabiha).' },
        'fish': { reason: 'All fish and seafood with scales are halal and do not require ritual slaughter.' },
        'salmon': { reason: 'Salmon and all fish with scales are halal.' },
        'tuna': { reason: 'Tuna and all fish with scales are halal.' },
        'shrimp': { reason: 'Shrimp is considered halal by most scholars.' },
        'eggs': { reason: 'Eggs from halal birds (chickens, ducks, etc.) are permissible.' },
        
        // Nuts & Seeds
        'almonds': { reason: 'All nuts are naturally halal and nutritious.' },
        'walnuts': { reason: 'All nuts are naturally halal and nutritious.' },
        'cashews': { reason: 'All nuts are naturally halal and nutritious.' },
        'peanuts': { reason: 'Peanuts and all nuts are naturally halal.' },
        
        // Beverages
        'water': { reason: 'Water is the most pure and halal beverage.' },
        'juice': { reason: 'Pure fruit juice without alcohol is halal.' },
        'tea': { reason: 'Tea is halal and permissible to drink.' },
        'coffee': { reason: 'Coffee is halal and permissible to drink.' },
        
        // Sweeteners
        'honey': { reason: 'Honey is explicitly mentioned as halal in the Quran.' },
        'sugar': { reason: 'Sugar from plant sources is naturally halal.' },
    },
    
    // Haram Foods
    haram: {
        // Pork & Derivatives
        'pork': { reason: 'Pork is explicitly forbidden in the Quran (2:173, 5:3, 6:145, 16:115).' },
        'bacon': { reason: 'Bacon is made from pork, which is explicitly forbidden in Islam.' },
        'ham': { reason: 'Ham is pork meat, which is explicitly forbidden in Islam.' },
        'sausage': { reason: 'Most sausages contain pork. Even if labeled otherwise, verify the source.' },
        'pepperoni': { reason: 'Traditional pepperoni contains pork and is haram. Beef/turkey pepperoni may be halal if properly slaughtered.' },
        'lard': { reason: 'Lard is pig fat and is forbidden in Islam.' },
        
        // Alcohol & Intoxicants
        'alcohol': { reason: 'All intoxicants are forbidden in Islam (Quran 5:90).' },
        'wine': { reason: 'Wine is explicitly forbidden as an intoxicant (Quran 5:90).' },
        'beer': { reason: 'Beer is an intoxicant and is forbidden in Islam.' },
        'vodka': { reason: 'All alcoholic beverages are forbidden in Islam.' },
        'whiskey': { reason: 'All alcoholic beverages are forbidden in Islam.' },
        'rum': { reason: 'All alcoholic beverages are forbidden in Islam.' },
        
        // Non-Halal Meat
        'dog': { reason: 'Dog meat is forbidden in Islam.' },
        'cat': { reason: 'Carnivorous animals are forbidden in Islam.' },
        
        // Blood
        'blood': { reason: 'Consumption of blood is explicitly forbidden (Quran 2:173, 5:3).' },
        'blood sausage': { reason: 'Contains blood, which is explicitly forbidden in Islam.' },
        
        // Additives
        'e120': { reason: 'E120 (Carmine/Cochineal) is derived from insects and is considered haram by most scholars.' },
        'carmine': { reason: 'Carmine is a red dye made from crushed insects and is haram.' },
        'cochineal': { reason: 'Cochineal is derived from insects and is considered haram.' },
    },
    
    // Mushbooh (Doubtful) Foods
    mushbooh: {
        'gelatin': { 
            reason: 'Gelatin can be derived from pork (haram), beef (halal if zabiha), or fish/plant sources (halal). Always verify the source.',
            details: 'Look for "beef gelatin" or "fish gelatin" labels. Pork gelatin is haram. Plant-based alternatives like agar-agar are halal.'
        },
        'cheese': { 
            reason: 'Cheese may contain animal rennet from non-halal sources. Microbial or vegetable rennet is halal.',
            details: 'Check labels for "microbial rennet" or "vegetable rennet". Animal rennet requires verification of the source animal and slaughter method.'
        },
        'vanilla extract': { 
            reason: 'Most vanilla extracts contain alcohol as a solvent. Alcohol-free vanilla is halal.',
            details: 'Look for "alcohol-free" or "halal-certified" vanilla extract. Some scholars permit vanilla extract despite alcohol content due to transformation.'
        },
        'marshmallow': { 
            reason: 'Marshmallows typically contain gelatin, which may be from pork or non-zabiha sources.',
            details: 'Check for halal certification or gelatin source. Vegan marshmallows are halal.'
        },
        'gummy bears': { 
            reason: 'Most gummy candies contain gelatin from pork or non-halal sources.',
            details: 'Look for halal-certified gummy candies or those made with pectin instead of gelatin.'
        },
        'bread': { 
            reason: 'Some breads may contain mono- and diglycerides from animal fats, or L-cysteine from hair.',
            details: 'Check ingredients for animal-derived additives. Most basic breads are halal.'
        },
        'chocolate': { 
            reason: 'May contain alcohol-based flavorings or animal-derived emulsifiers.',
            details: 'Check for alcohol in ingredients and verify emulsifier sources. Dark chocolate is often safer.'
        },
        'e471': { 
            reason: 'E471 (Mono- and diglycerides) can be derived from plant or animal fats.',
            details: 'Verify the source. Plant-based E471 is halal, animal-based requires verification.'
        },
        'e472': { 
            reason: 'E472 can be derived from plant or animal sources.',
            details: 'Check if it\'s from plant-based sources (halal) or animal-based (requires verification).'
        },
        'whey': { 
            reason: 'Whey may be processed with animal-derived enzymes.',
            details: 'Look for halal certification or verify enzyme sources.'
        },
        'l-cysteine': { 
            reason: 'L-cysteine can be derived from human hair, duck feathers, or synthetic sources.',
            details: 'Synthetic L-cysteine is halal. Hair-derived is questionable. Verify the source.'
        },
    }
};

/**
 * Check if a food item is Halal, Haram, or Mushbooh
 * @param {string} foodItem - The food item to check
 * @returns {Object} - Status and reason
 */
function checkHalalStatus(foodItem) {
    const normalizedFood = foodItem.toLowerCase().trim();
    
    // Check Halal
    if (halalDatabase.halal[normalizedFood]) {
        return {
            status: 'halal',
            food: foodItem,
            reason: halalDatabase.halal[normalizedFood].reason,
            details: halalDatabase.halal[normalizedFood].details || null
        };
    }
    
    // Check Haram
    if (halalDatabase.haram[normalizedFood]) {
        return {
            status: 'haram',
            food: foodItem,
            reason: halalDatabase.haram[normalizedFood].reason,
            details: halalDatabase.haram[normalizedFood].details || null
        };
    }
    
    // Check Mushbooh
    if (halalDatabase.mushbooh[normalizedFood]) {
        return {
            status: 'mushbooh',
            food: foodItem,
            reason: halalDatabase.mushbooh[normalizedFood].reason,
            details: halalDatabase.mushbooh[normalizedFood].details || null
        };
    }
    
    // Not found in database
    return {
        status: 'unknown',
        food: foodItem,
        reason: 'This item is not in our database. Please verify with a certified halal authority or check the ingredients list for haram substances (pork, alcohol, non-halal meat, blood, certain additives).',
        details: 'Common haram ingredients to watch for: Pork and derivatives, Alcohol, Non-zabiha meat, Gelatin (unless halal-certified), Carmine/E120, Animal-derived enzymes or emulsifiers.'
    };
}
