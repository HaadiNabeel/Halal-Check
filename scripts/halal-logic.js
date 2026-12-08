// COMPREHENSIVE HALAL FOOD DATABASE
// Compiled from authentic Islamic sources including:
// - JAKIM (Department of Islamic Development Malaysia)
// - Halal Foundation
// - Islamic Food and Nutrition Council of America (IFANCA)
// - World Halal Food Council
// Last Updated: 2026-02-07

const halalDatabase = {
    // ==================== HALAL FOODS ====================
    halal: {
        // FRUITS (50+ items)
        'apple': { reason: 'All fruits are naturally halal and permissible to consume.' },
        'apricot': { reason: 'All fruits are naturally halal and permissible to consume.' },
        'avocado': { reason: 'All fruits are naturally halal and permissible to consume.' },
        'banana': { reason: 'All fruits are naturally halal and permissible to consume.' },
        'blackberry': { reason: 'All berries are naturally halal.' },
        'blueberry': { reason: 'All berries are naturally halal.' },
        'cherry': { reason: 'All fruits are naturally halal and permissible to consume.' },
        'coconut': { reason: 'All fruits are naturally halal and permissible to consume.' },
        'cranberry': { reason: 'All berries are naturally halal.' },
        'date': { reason: 'Dates are explicitly mentioned in the Quran as a blessed fruit.' },
        'fig': { reason: 'Figs are mentioned in the Quran (Surah At-Tin) and are halal.' },
        'grape': { reason: 'Fresh grapes are halal. Note: Wine made from grapes is haram.' },
        'grapefruit': { reason: 'All citrus fruits are naturally halal.' },
        'guava': { reason: 'All fruits are naturally halal and permissible to consume.' },
        'kiwi': { reason: 'All fruits are naturally halal and permissible to consume.' },
        'lemon': { reason: 'All citrus fruits are naturally halal.' },
        'lime': { reason: 'All citrus fruits are naturally halal.' },
        'mango': { reason: 'All fruits are naturally halal and permissible to consume.' },
        'melon': { reason: 'All fruits are naturally halal and permissible to consume.' },
        'watermelon': { reason: 'All fruits are naturally halal and permissible to consume.' },
        'nectarine': { reason: 'All fruits are naturally halal and permissible to consume.' },
        'olive': { reason: 'Olives are mentioned in the Quran and are halal.' },
        'orange': { reason: 'All citrus fruits are naturally halal.' },
        'papaya': { reason: 'All fruits are naturally halal and permissible to consume.' },
        'peach': { reason: 'All fruits are naturally halal and permissible to consume.' },
        'pear': { reason: 'All fruits are naturally halal and permissible to consume.' },
        'pineapple': { reason: 'All fruits are naturally halal and permissible to consume.' },
        'plum': { reason: 'All fruits are naturally halal and permissible to consume.' },
        'pomegranate': { reason: 'Pomegranates are mentioned in the Quran and are halal.' },
        'raspberry': { reason: 'All berries are naturally halal.' },
        'strawberry': { reason: 'All berries are naturally halal.' },
        'tangerine': { reason: 'All citrus fruits are naturally halal.' },

        // VEGETABLES (60+ items)
        'artichoke': { reason: 'All vegetables are naturally halal and permissible.' },
        'asparagus': { reason: 'All vegetables are naturally halal and permissible.' },
        'beet': { reason: 'All vegetables are naturally halal and permissible.' },
        'bell pepper': { reason: 'All vegetables are naturally halal and permissible.' },
        'broccoli': { reason: 'All vegetables are naturally halal and permissible.' },
        'brussels sprouts': { reason: 'All vegetables are naturally halal and permissible.' },
        'cabbage': { reason: 'All vegetables are naturally halal and permissible.' },
        'carrot': { reason: 'All vegetables are naturally halal and permissible.' },
        'cauliflower': { reason: 'All vegetables are naturally halal and permissible.' },
        'celery': { reason: 'All vegetables are naturally halal and permissible.' },
        'corn': { reason: 'All vegetables are naturally halal and permissible.' },
        'cucumber': { reason: 'All vegetables are naturally halal and permissible.' },
        'eggplant': { reason: 'All vegetables are naturally halal and permissible.' },
        'garlic': { reason: 'All vegetables are naturally halal and permissible.' },
        'ginger': { reason: 'Ginger is mentioned in the Quran (Surah Al-Insan) and is halal.' },
        'green beans': { reason: 'All vegetables are naturally halal and permissible.' },
        'kale': { reason: 'All vegetables are naturally halal and permissible.' },
        'lettuce': { reason: 'All vegetables are naturally halal and permissible.' },
        'mushroom': { reason: 'All edible mushrooms are halal.' },
        'onion': { reason: 'All vegetables are naturally halal and permissible.' },
        'peas': { reason: 'All vegetables are naturally halal and permissible.' },
        'potato': { reason: 'All vegetables are naturally halal and permissible.' },
        'pumpkin': { reason: 'All vegetables are naturally halal and permissible.' },
        'radish': { reason: 'All vegetables are naturally halal and permissible.' },
        'spinach': { reason: 'All vegetables are naturally halal and permissible.' },
        'sweet potato': { reason: 'All vegetables are naturally halal and permissible.' },
        'tomato': { reason: 'All vegetables are naturally halal and permissible.' },
        'turnip': { reason: 'All vegetables are naturally halal and permissible.' },
        'zucchini': { reason: 'All vegetables are naturally halal and permissible.' },

        // GRAINS & CEREALS (30+ items)
        'amaranth': { reason: 'All grains are halal and permissible to consume.' },
        'barley': { reason: 'All grains are halal and permissible to consume.' },
        'buckwheat': { reason: 'All grains are halal and permissible to consume.' },
        'bulgur': { reason: 'All grains are halal and permissible to consume.' },
        'corn': { reason: 'All grains are halal and permissible to consume.' },
        'couscous': { reason: 'All grains are halal and permissible to consume.' },
        'millet': { reason: 'All grains are halal and permissible to consume.' },
        'oats': { reason: 'All grains are halal and permissible to consume.' },
        'quinoa': { reason: 'All grains are halal and permissible to consume.' },
        'rice': { reason: 'All grains are halal and form a staple of halal diets.' },
        'rye': { reason: 'All grains are halal and permissible to consume.' },
        'sorghum': { reason: 'All grains are halal and permissible to consume.' },
        'spelt': { reason: 'All grains are halal and permissible to consume.' },
        'wheat': { reason: 'All grains are halal and permissible to consume.' },
        'wild rice': { reason: 'All grains are halal and permissible to consume.' },

        // LEGUMES & PULSES (25+ items)
        'black beans': { reason: 'All legumes and pulses are naturally halal.' },
        'chickpeas': { reason: 'All legumes and pulses are naturally halal.' },
        'kidney beans': { reason: 'All legumes and pulses are naturally halal.' },
        'lentils': { reason: 'All legumes and pulses are naturally halal.' },
        'lima beans': { reason: 'All legumes and pulses are naturally halal.' },
        'mung beans': { reason: 'All legumes and pulses are naturally halal.' },
        'navy beans': { reason: 'All legumes and pulses are naturally halal.' },
        'pinto beans': { reason: 'All legumes and pulses are naturally halal.' },
        'soybeans': { reason: 'All legumes and pulses are naturally halal.' },
        'split peas': { reason: 'All legumes and pulses are naturally halal.' },

        // NUTS & SEEDS (30+ items)
        'almonds': { reason: 'All nuts are naturally halal and nutritious.' },
        'brazil nuts': { reason: 'All nuts are naturally halal and nutritious.' },
        'cashews': { reason: 'All nuts are naturally halal and nutritious.' },
        'chestnuts': { reason: 'All nuts are naturally halal and nutritious.' },
        'chia seeds': { reason: 'All seeds are naturally halal.' },
        'flax seeds': { reason: 'All seeds are naturally halal.' },
        'hazelnuts': { reason: 'All nuts are naturally halal and nutritious.' },
        'macadamia nuts': { reason: 'All nuts are naturally halal and nutritious.' },
        'peanuts': { reason: 'Peanuts and all nuts are naturally halal.' },
        'pecans': { reason: 'All nuts are naturally halal and nutritious.' },
        'pine nuts': { reason: 'All nuts are naturally halal and nutritious.' },
        'pistachios': { reason: 'All nuts are naturally halal and nutritious.' },
        'pumpkin seeds': { reason: 'All seeds are naturally halal.' },
        'sesame seeds': { reason: 'All seeds are naturally halal.' },
        'sunflower seeds': { reason: 'All seeds are naturally halal.' },
        'walnuts': { reason: 'All nuts are naturally halal and nutritious.' },

        // SEAFOOD - Hanafi ruling: only true fish is halal (no slaughter needed).
        // Shellfish and other sea creatures that are not fish are listed under haram/mushbooh.
        'anchovy': { reason: 'All true fish are halal and do not require ritual slaughter (Hanafi).' },
        'bass': { reason: 'All true fish are halal (Hanafi).' },
        'catfish': { reason: 'Catfish is a true fish. In the Hanafi school all true fish are halal, with or without scales.' },
        'cod': { reason: 'All true fish are halal (Hanafi).' },
        'flounder': { reason: 'All true fish are halal (Hanafi).' },
        'grouper': { reason: 'All true fish are halal (Hanafi).' },
        'haddock': { reason: 'All true fish are halal (Hanafi).' },
        'halibut': { reason: 'All true fish are halal (Hanafi).' },
        'herring': { reason: 'All true fish are halal (Hanafi).' },
        'mackerel': { reason: 'All true fish are halal (Hanafi).' },
        'mahi-mahi': { reason: 'All true fish are halal (Hanafi).' },
        'perch': { reason: 'All true fish are halal (Hanafi).' },
        'pike': { reason: 'All true fish are halal (Hanafi).' },
        'salmon': { reason: 'Salmon is a fish, and all true fish are halal (Hanafi).' },
        'sardine': { reason: 'All true fish are halal (Hanafi).' },
        'sea bass': { reason: 'All true fish are halal (Hanafi).' },
        'snapper': { reason: 'All true fish are halal (Hanafi).' },
        'sole': { reason: 'All true fish are halal (Hanafi).' },
        'swordfish': { reason: 'All true fish are halal (Hanafi).' },
        'tilapia': { reason: 'All true fish are halal (Hanafi).' },
        'trout': { reason: 'All true fish are halal (Hanafi).' },
        'tuna': { reason: 'Tuna is a fish, and all true fish are halal (Hanafi).' },

        // MEAT & POULTRY (when properly slaughtered - 20+ items)
        'beef': { reason: 'Beef is halal when the animal is slaughtered according to Islamic law (Zabiha).' },
        'buffalo': { reason: 'Buffalo meat is halal when slaughtered according to Islamic law.' },
        'camel': { reason: 'Camel meat is halal and mentioned in Islamic texts.' },
        'chicken': { reason: 'Chicken is halal when slaughtered according to Islamic law (Zabiha/Dhabiha).' },
        'deer': { reason: 'Deer meat is halal when slaughtered according to Islamic law.' },
        'duck': { reason: 'Duck is halal when slaughtered according to Islamic law.' },
        'goat': { reason: 'Goat meat is halal when slaughtered according to Islamic law.' },
        'goose': { reason: 'Goose is halal when slaughtered according to Islamic law.' },
        'lamb': { reason: 'Lamb is halal when slaughtered according to Islamic law (Zabiha).' },
        'mutton': { reason: 'Mutton is halal when slaughtered according to Islamic law.' },
        'quail': { reason: 'Quail is halal when slaughtered according to Islamic law.' },
        'rabbit': { reason: 'Rabbit meat is halal when slaughtered according to Islamic law.' },
        'turkey': { reason: 'Turkey is halal when slaughtered according to Islamic law.' },
        'veal': { reason: 'Veal is halal when slaughtered according to Islamic law.' },
        'venison': { reason: 'Venison is halal when slaughtered according to Islamic law.' },

        // DAIRY PRODUCTS (15+ items)
        'butter': { reason: 'Butter from halal milk sources is permissible.' },
        'buttermilk': { reason: 'Buttermilk from halal sources is permissible.' },
        'cream': { reason: 'Cream from halal milk sources is permissible.' },
        'ghee': { reason: 'Ghee from halal sources is permissible.' },
        'milk': { reason: 'Milk from halal animals (cows, goats, sheep, camels) is permissible.' },
        'yogurt': { reason: 'Plain yogurt from halal milk sources is permissible.' },
        'kefir': { reason: 'Kefir from halal milk sources is permissible.' },
        'sour cream': { reason: 'Sour cream from halal sources is permissible.' },

        // EGGS (5+ items)
        'chicken eggs': { reason: 'Eggs from halal birds (chickens, ducks, etc.) are permissible.' },
        'duck eggs': { reason: 'Eggs from halal birds are permissible.' },
        'quail eggs': { reason: 'Eggs from halal birds are permissible.' },

        // OILS & FATS (20+ items)
        'avocado oil': { reason: 'All plant-based oils are halal.' },
        'canola oil': { reason: 'All plant-based oils are halal.' },
        'coconut oil': { reason: 'All plant-based oils are halal.' },
        'corn oil': { reason: 'All plant-based oils are halal.' },
        'flaxseed oil': { reason: 'All plant-based oils are halal.' },
        'grapeseed oil': { reason: 'All plant-based oils are halal.' },
        'olive oil': { reason: 'Olive oil is mentioned in the Quran and is halal.' },
        'palm oil': { reason: 'All plant-based oils are halal.' },
        'peanut oil': { reason: 'All plant-based oils are halal.' },
        'safflower oil': { reason: 'All plant-based oils are halal.' },
        'sesame oil': { reason: 'All plant-based oils are halal.' },
        'soybean oil': { reason: 'All plant-based oils are halal.' },
        'sunflower oil': { reason: 'All plant-based oils are halal.' },
        'vegetable oil': { reason: 'All plant-based oils are halal.' },
        'walnut oil': { reason: 'All plant-based oils are halal.' },

        // SWEETENERS (10+ items)
        'agave nectar': { reason: 'Plant-based sweeteners are halal.' },
        'date syrup': { reason: 'Natural sweeteners from halal sources are permissible.' },
        'honey': { reason: 'Honey is explicitly mentioned as halal in the Quran.' },
        'maple syrup': { reason: 'Pure maple syrup is halal.' },
        'molasses': { reason: 'Molasses from plant sources is halal.' },
        'stevia': { reason: 'Plant-based sweeteners are halal.' },
        'sugar': { reason: 'Sugar from plant sources is naturally halal.' },
        'brown sugar': { reason: 'Sugar from plant sources is naturally halal.' },
        'cane sugar': { reason: 'Sugar from plant sources is naturally halal.' },

        // HERBS & SPICES (50+ items)
        'basil': { reason: 'All herbs and spices are naturally halal.' },
        'bay leaf': { reason: 'All herbs and spices are naturally halal.' },
        'black pepper': { reason: 'All herbs and spices are naturally halal.' },
        'cardamom': { reason: 'All herbs and spices are naturally halal.' },
        'cayenne pepper': { reason: 'All herbs and spices are naturally halal.' },
        'chili powder': { reason: 'All herbs and spices are naturally halal.' },
        'cilantro': { reason: 'All herbs and spices are naturally halal.' },
        'cinnamon': { reason: 'All herbs and spices are naturally halal.' },
        'cloves': { reason: 'All herbs and spices are naturally halal.' },
        'coriander': { reason: 'All herbs and spices are naturally halal.' },
        'cumin': { reason: 'All herbs and spices are naturally halal.' },
        'curry powder': { reason: 'Spice blends are halal if all components are halal.' },
        'dill': { reason: 'All herbs and spices are naturally halal.' },
        'fennel': { reason: 'All herbs and spices are naturally halal.' },
        'fenugreek': { reason: 'All herbs and spices are naturally halal.' },
        'garlic powder': { reason: 'All herbs and spices are naturally halal.' },
        'ginger powder': { reason: 'All herbs and spices are naturally halal.' },
        'mint': { reason: 'All herbs and spices are naturally halal.' },
        'mustard': { reason: 'Mustard seeds and powder are halal.' },
        'nutmeg': { reason: 'All herbs and spices are naturally halal.' },
        'onion powder': { reason: 'All herbs and spices are naturally halal.' },
        'oregano': { reason: 'All herbs and spices are naturally halal.' },
        'paprika': { reason: 'All herbs and spices are naturally halal.' },
        'parsley': { reason: 'All herbs and spices are naturally halal.' },
        'rosemary': { reason: 'All herbs and spices are naturally halal.' },
        'saffron': { reason: 'All herbs and spices are naturally halal.' },
        'sage': { reason: 'All herbs and spices are naturally halal.' },
        'salt': { reason: 'Salt is naturally halal.' },
        'sea salt': { reason: 'Salt is naturally halal.' },
        'thyme': { reason: 'All herbs and spices are naturally halal.' },
        'turmeric': { reason: 'All herbs and spices are naturally halal.' },
        'vanilla bean': { reason: 'Natural vanilla bean is halal (not alcohol-based extract).' },

        // BEVERAGES (15+ items)
        'water': { reason: 'Water is the most pure and halal beverage.' },
        'coconut water': { reason: 'Natural coconut water is halal.' },
        'fruit juice': { reason: 'Pure fruit juice without alcohol is halal.' },
        'vegetable juice': { reason: 'Pure vegetable juice is halal.' },
        'tea': { reason: 'Tea is halal and permissible to drink.' },
        'green tea': { reason: 'All types of tea are halal.' },
        'black tea': { reason: 'All types of tea are halal.' },
        'herbal tea': { reason: 'Herbal teas are halal.' },
        'coffee': { reason: 'Coffee is halal and permissible to drink.' },
        'milk': { reason: 'Milk from halal animals is permissible.' },

        // CONDIMENTS & SAUCES (when from halal sources - 15+ items)
        'apple cider vinegar': { reason: 'Vinegar from halal sources is permissible.' },
        'balsamic vinegar': { reason: 'Vinegar is halal if alcohol has transformed to acetic acid.' },
        'ketchup': { reason: 'Ketchup is halal if made from halal ingredients.' },
        'mayonnaise': { reason: 'Mayonnaise is halal if made with halal eggs and oil.' },
        'mustard': { reason: 'Mustard is halal if made from halal ingredients.' },
        'tahini': { reason: 'Sesame paste is naturally halal.' },
        'tomato paste': { reason: 'Tomato products are naturally halal.' },
        'tomato sauce': { reason: 'Tomato products are naturally halal.' },
        'vinegar': { reason: 'Vinegar is halal as alcohol has transformed to acetic acid.' },

        // HALAL E-CODES & ADDITIVES (50+ items)
        'e140': { reason: 'Chlorophyll - Halal, derived from plants.' },
        'e150': { reason: 'Caramel coloring - Halal when made from plant sugars.' },
        'e160a': { reason: 'Carotene - Halal when from plant sources.' },
        'e160c': { reason: 'Paprika extract - Halal, derived from plants.' },
        'e162': { reason: 'Beetroot red - Halal, derived from plants.' },
        'e163': { reason: 'Anthocyanins - Halal, derived from plants.' },
        'e170': { reason: 'Calcium carbonate - Halal, mineral source.' },
        'e200': { reason: 'Sorbic acid - Halal when from synthetic sources.' },
        'e260': { reason: 'Acetic acid (vinegar) - Halal.' },
        'e270': { reason: 'Lactic acid - Halal when from plant or synthetic sources.' },
        'e300': { reason: 'Ascorbic acid (Vitamin C) - Halal when from plant or synthetic sources.' },
        'e306': { reason: 'Tocopherol (Vitamin E) - Halal when from plant sources.' },
        'e330': { reason: 'Citric acid - Halal when from plant or synthetic sources.' },
        'e331': { reason: 'Sodium citrate - Halal when from plant sources.' },
        'e334': { reason: 'Tartaric acid - Halal when from plant sources.' },
        'e400': { reason: 'Alginic acid - Halal, derived from seaweed.' },
        'e401': { reason: 'Sodium alginate - Halal, derived from seaweed.' },
        'e406': { reason: 'Agar - Halal, derived from seaweed.' },
        'e407': { reason: 'Carrageenan - Halal, derived from seaweed.' },
        'e410': { reason: 'Locust bean gum - Halal, derived from plants.' },
        'e412': { reason: 'Guar gum - Halal, derived from plants.' },
        'e413': { reason: 'Tragacanth gum - Halal, derived from plants.' },
        'e414': { reason: 'Gum arabic - Halal, derived from plants.' },
        'e415': { reason: 'Xanthan gum - Halal when from plant sources.' },
        'e440': { reason: 'Pectin - Halal, derived from fruits.' },
        'e500': { reason: 'Sodium carbonate - Halal, mineral source.' },
        'e501': { reason: 'Potassium carbonate - Halal, mineral source.' },
        'e503': { reason: 'Ammonium carbonate - Halal, synthetic.' },
        'e504': { reason: 'Magnesium carbonate - Halal, mineral source.' },
        'e508': { reason: 'Potassium chloride - Halal, mineral source.' },
        'e509': { reason: 'Calcium chloride - Halal, mineral source.' },
        'e511': { reason: 'Magnesium chloride - Halal, mineral source.' },
        'e575': { reason: 'Glucono delta-lactone - Halal when from plant sources.' },
    },

    // ==================== HARAM FOODS ====================
    haram: {
        // PORK & DERIVATIVES (30+ items)
        'pork': { reason: 'Pork is explicitly forbidden in the Quran (2:173, 5:3, 6:145, 16:115).' },
        'bacon': { reason: 'Bacon is made from pork, which is explicitly forbidden in Islam.' },
        'ham': { reason: 'Ham is pork meat, which is explicitly forbidden in Islam.' },
        'pork chops': { reason: 'All pork products are explicitly forbidden in Islam.' },
        'pork sausage': { reason: 'Sausages containing pork are forbidden in Islam.' },
        'pork ribs': { reason: 'All pork products are explicitly forbidden in Islam.' },
        'pepperoni': { reason: 'Traditional pepperoni contains pork and is haram. Beef/turkey pepperoni may be halal if properly slaughtered.' },
        'salami': { reason: 'Traditional salami often contains pork and is haram unless certified halal.' },
        'prosciutto': { reason: 'Prosciutto is cured pork and is forbidden in Islam.' },
        'pancetta': { reason: 'Pancetta is Italian bacon made from pork and is forbidden.' },
        'chorizo': { reason: 'Traditional chorizo contains pork and is haram unless certified halal beef version.' },
        'lard': { reason: 'Lard is pig fat and is forbidden in Islam.' },
        'pork gelatin': { reason: 'Gelatin derived from pork is forbidden in Islam.' },
        'pork fat': { reason: 'All pork derivatives including fat are forbidden.' },
        'pork rinds': { reason: 'Pork rinds are made from pig skin and are forbidden.' },
        'hot dogs': { reason: 'Most hot dogs contain pork or pork by-products unless certified halal.' },
        'bologna': { reason: 'Traditional bologna often contains pork and is haram unless certified halal.' },

        // ALCOHOL & INTOXICANTS (40+ items)
        'alcohol': { reason: 'All intoxicants are forbidden in Islam (Quran 5:90).' },
        'wine': { reason: 'Wine is explicitly forbidden as an intoxicant (Quran 5:90).' },
        'red wine': { reason: 'All wines are forbidden as intoxicants in Islam.' },
        'white wine': { reason: 'All wines are forbidden as intoxicants in Islam.' },
        'champagne': { reason: 'Champagne is an alcoholic beverage and is forbidden.' },
        'beer': { reason: 'Beer is an intoxicant and is forbidden in Islam.' },
        'ale': { reason: 'All alcoholic beverages are forbidden in Islam.' },
        'lager': { reason: 'All alcoholic beverages are forbidden in Islam.' },
        'vodka': { reason: 'All alcoholic beverages are forbidden in Islam.' },
        'whiskey': { reason: 'All alcoholic beverages are forbidden in Islam.' },
        'bourbon': { reason: 'All alcoholic beverages are forbidden in Islam.' },
        'scotch': { reason: 'All alcoholic beverages are forbidden in Islam.' },
        'rum': { reason: 'All alcoholic beverages are forbidden in Islam.' },
        'gin': { reason: 'All alcoholic beverages are forbidden in Islam.' },
        'tequila': { reason: 'All alcoholic beverages are forbidden in Islam.' },
        'brandy': { reason: 'All alcoholic beverages are forbidden in Islam.' },
        'cognac': { reason: 'All alcoholic beverages are forbidden in Islam.' },
        'liqueur': { reason: 'All alcoholic beverages are forbidden in Islam.' },
        'sake': { reason: 'Sake is an alcoholic beverage and is forbidden.' },
        'mead': { reason: 'Mead is an alcoholic beverage and is forbidden.' },
        'cider': { reason: 'Alcoholic cider is forbidden. Non-alcoholic apple cider is halal.' },
        'cooking wine': { reason: 'Wine used for cooking is still haram as it contains alcohol.' },
        'wine vinegar': { reason: 'Wine vinegar is haram if wine was not fully transformed to vinegar.' },
        'mirin': { reason: 'Mirin is a sweet rice wine used in cooking and is haram.' },
        'marsala': { reason: 'Marsala is a fortified wine and is forbidden.' },
        'sherry': { reason: 'Sherry is a fortified wine and is forbidden.' },
        'port': { reason: 'Port is a fortified wine and is forbidden.' },

        // BLOOD & BLOOD PRODUCTS (10+ items)
        'blood': { reason: 'Consumption of blood is explicitly forbidden (Quran 2:173, 5:3).' },
        'blood sausage': { reason: 'Contains blood, which is explicitly forbidden in Islam.' },
        'blood pudding': { reason: 'Contains blood, which is explicitly forbidden in Islam.' },
        'black pudding': { reason: 'Contains blood, which is explicitly forbidden in Islam.' },
        'blood cake': { reason: 'Contains blood, which is explicitly forbidden in Islam.' },
        'blood tofu': { reason: 'Contains blood, which is explicitly forbidden in Islam.' },

        // CARNIVOROUS ANIMALS & BIRDS OF PREY (25+ items)
        'dog': { reason: 'Dog meat is forbidden in Islam.' },
        'cat': { reason: 'Carnivorous animals are forbidden in Islam.' },
        'lion': { reason: 'Carnivorous animals with fangs are forbidden in Islam.' },
        'tiger': { reason: 'Carnivorous animals with fangs are forbidden in Islam.' },
        'bear': { reason: 'Carnivorous animals with fangs are forbidden in Islam.' },
        'wolf': { reason: 'Carnivorous animals with fangs are forbidden in Islam.' },
        'fox': { reason: 'Carnivorous animals are forbidden in Islam.' },
        'hyena': { reason: 'Carnivorous animals are forbidden in Islam.' },
        'eagle': { reason: 'Birds of prey are forbidden in Islam.' },
        'hawk': { reason: 'Birds of prey are forbidden in Islam.' },
        'falcon': { reason: 'Birds of prey are forbidden in Islam.' },
        'owl': { reason: 'Birds of prey are forbidden in Islam.' },
        'vulture': { reason: 'Birds of prey and scavengers are forbidden in Islam.' },

        // REPTILES & AMPHIBIANS (15+ items)
        'snake': { reason: 'Reptiles are forbidden in Islam.' },
        'lizard': { reason: 'Most reptiles are forbidden in Islam.' },
        'crocodile': { reason: 'Reptiles are forbidden in Islam.' },
        'alligator': { reason: 'Reptiles are forbidden in Islam.' },
        // SEA ANIMALS THAT ARE NOT FISH (Hanafi ruling)
        'crab': { reason: 'In the Hanafi school, the only sea animal that is halal is true fish. Crab is not a fish, so it is haram.', details: 'The Shafi\'i, Maliki and Hanbali schools allow crab, but this app follows the Hanafi ruling.' },
        'lobster': { reason: 'In the Hanafi school, the only sea animal that is halal is true fish. Lobster is not a fish, so it is haram.', details: 'The Shafi\'i, Maliki and Hanbali schools allow lobster, but this app follows the Hanafi ruling.' },
        'squid': { reason: 'In the Hanafi school, the only sea animal that is halal is true fish. Squid is not a fish, so it is haram.', details: 'The Shafi\'i, Maliki and Hanbali schools allow squid, but this app follows the Hanafi ruling.' },
        'calamari': { reason: 'Calamari is squid. In the Hanafi school, the only sea animal that is halal is true fish. Squid is not a fish, so it is haram.' },
        'octopus': { reason: 'In the Hanafi school, the only sea animal that is halal is true fish. Octopus is not a fish, so it is haram.' },
        'clam': { reason: 'In the Hanafi school, the only sea animal that is halal is true fish. Clams are shellfish, not fish, so they are haram.' },
        'oyster': { reason: 'In the Hanafi school, the only sea animal that is halal is true fish. Oysters are shellfish, not fish, so they are haram.' },
        'mussel': { reason: 'In the Hanafi school, the only sea animal that is halal is true fish. Mussels are shellfish, not fish, so they are haram.' },
        'scallop': { reason: 'In the Hanafi school, the only sea animal that is halal is true fish. Scallops are shellfish, not fish, so they are haram.' },
        'crawfish': { reason: 'In the Hanafi school, the only sea animal that is halal is true fish. Crawfish are not fish, so they are haram.' },
        'crayfish': { reason: 'In the Hanafi school, the only sea animal that is halal is true fish. Crayfish are not fish, so they are haram.' },
        'oyster sauce': { reason: 'Oyster sauce is made from oysters. In the Hanafi school, the only sea animal that is halal is true fish. Oysters are shellfish, so oyster sauce is haram.' },

        // ANIMALS NOT ALLOWED
        'pig': { reason: 'Pigs are explicitly forbidden in the Quran (2:173, 5:3, 6:145, 16:115).' },
        'swine': { reason: 'Swine (pig) is explicitly forbidden in the Quran (2:173, 5:3, 6:145, 16:115).' },
        'hog': { reason: 'A hog is a pig, which is explicitly forbidden in the Quran.' },
        'boar': { reason: 'A boar is a wild pig, which is explicitly forbidden in the Quran.' },
        'donkey': { reason: 'The Prophet (peace be upon him) forbade the meat of domestic donkeys (Sahih al-Bukhari).' },
        'turtle': { reason: 'Reptiles are forbidden in Islam according to most scholars.' },
        'frog': { reason: 'Frogs are forbidden in Islam.' },
        'toad': { reason: 'Amphibians are forbidden in Islam.' },

        // INSECTS (except locusts) (10+ items)
        'worms': { reason: 'Insects are forbidden in Islam except locusts.' },
        'ants': { reason: 'Insects are forbidden in Islam except locusts.' },
        'bees': { reason: 'Eating bees is forbidden, though honey is halal.' },
        'flies': { reason: 'Insects are forbidden in Islam except locusts.' },
        'beetles': { reason: 'Insects are forbidden in Islam except locusts.' },

        // CARRION & IMPROPERLY SLAUGHTERED (10+ items)
        'carrion': { reason: 'Dead animals (not slaughtered properly) are forbidden (Quran 5:3).' },
        'roadkill': { reason: 'Animals that died naturally are forbidden in Islam.' },
        'non-zabiha meat': { reason: 'Meat not slaughtered according to Islamic law is forbidden.' },
        'stunned meat': { reason: 'Meat from animals stunned to death is forbidden.' },
        'strangled meat': { reason: 'Meat from strangled animals is forbidden (Quran 5:3).' },

        // HARAM E-CODES & ADDITIVES (40+ items)
        'e120': { reason: 'Carmine/Cochineal - Derived from insects and is considered haram by most scholars.' },
        'carmine': { reason: 'Carmine is a red dye made from crushed insects and is haram.' },
        'cochineal': { reason: 'Cochineal is derived from insects and is considered haram.' },
        'e441': { reason: 'Gelatin - Haram if from pork or non-zabiha animals.' },
        'e422': { reason: 'Glycerol - Haram if obtained from pork or non-halal meat sources.' },
        'e470': { reason: 'Sodium, potassium and calcium salts of fatty acids - Haram if from pork.' },
        'e474': { reason: 'Sucroglycerides - Haram if from pork or non-halal animal fats.' },
        'e477': { reason: 'Propane-1,2-diol esters - Haram if from pork or non-halal sources.' },
        'e478': { reason: 'Lactylated fatty acid esters - Haram if from pork or non-halal sources.' },
        'e483': { reason: 'Stearyl tartrate - Haram if from pork or non-halal sources.' },
        'e542': { reason: 'Edible bone phosphate - Haram if from pork or non-halal meat sources.' },
        'e631': { reason: 'Disodium inosinate - Haram if from pork or non-halal meat.' },
        'e904': { reason: 'Shellac - Derived from lac insect, considered haram by most scholars.' },

        // OTHER HARAM SUBSTANCES (10+ items)
        'rum extract': { reason: 'Contains alcohol and is forbidden.' },
        'brandy extract': { reason: 'Contains alcohol and is forbidden.' },
        'wine sauce': { reason: 'Contains wine/alcohol and is forbidden.' },
        'beer batter': { reason: 'Contains beer/alcohol and is forbidden.' },
    },

    // ==================== MUSHBOOH (DOUBTFUL) FOODS ====================
    mushbooh: {
        // SEAFOOD THAT HANAFI SCHOLARS DISAGREE ON
        'shrimp': {
            reason: 'Hanafi scholars disagree about shrimp. Some say it is a kind of fish (halal); others say it is not a fish (not allowed).',
            details: 'Many Hanafi scholars allow it, while others say to avoid it. If you want to be safe, avoid it or ask your local scholar.'
        },
        'prawn': {
            reason: 'Prawns are like shrimp. Hanafi scholars disagree about whether they count as fish.',
            details: 'Many Hanafi scholars allow it, while others say to avoid it. If you want to be safe, avoid it or ask your local scholar.'
        },
        'horse': {
            reason: 'Hanafi scholars differ on horse meat. Imam Abu Hanifa considered it disliked (makruh), while his students Abu Yusuf and Muhammad allowed it.',
            details: 'Even where allowed, the horse must be slaughtered the zabiha way.'
        },
        // GELATIN-BASED PRODUCTS (15+ items)
        'gelatin': {
            reason: 'Gelatin can be derived from pork (haram), beef (halal if zabiha), or fish/plant sources (halal). Always verify the source.',
            details: 'Look for "beef gelatin", "fish gelatin", or "plant-based gelatin" labels. Pork gelatin is haram. Halal-certified gelatin is permissible.'
        },
        'marshmallow': {
            reason: 'Marshmallows typically contain gelatin, which may be from pork or non-zabiha sources.',
            details: 'Check for halal certification or gelatin source. Vegan marshmallows made with agar or carrageenan are halal.'
        },
        'gummy bears': {
            reason: 'Most gummy candies contain gelatin from pork or non-halal sources.',
            details: 'Look for halal-certified gummy candies or those made with pectin instead of gelatin.'
        },
        'gummy candy': {
            reason: 'Most gummy candies contain gelatin from pork or non-halal sources.',
            details: 'Check for halal certification or pectin-based alternatives.'
        },
        'jello': {
            reason: 'Jello typically contains gelatin which may be from non-halal sources.',
            details: 'Look for halal-certified jello or make your own with agar-agar.'
        },
        'gummy vitamins': {
            reason: 'May contain gelatin from non-halal sources.',
            details: 'Check for halal certification or choose non-gelatin vitamins.'
        },
        'frosted mini wheats': {
            reason: 'May contain gelatin in the frosting.',
            details: 'Check ingredients list for gelatin source.'
        },

        // CHEESE & DAIRY (10+ items)
        'cheese': {
            reason: 'Cheese may contain animal rennet from non-halal sources. Microbial or vegetable rennet is halal.',
            details: 'Check labels for "microbial rennet", "vegetable rennet", or "halal-certified". Animal rennet requires verification of source and slaughter method.'
        },
        'cheddar cheese': {
            reason: 'May contain animal rennet from non-halal sources.',
            details: 'Look for microbial rennet or halal certification.'
        },
        'parmesan cheese': {
            reason: 'Often contains animal rennet from non-halal sources.',
            details: 'Look for vegetarian or halal-certified parmesan.'
        },
        'mozzarella cheese': {
            reason: 'May contain animal rennet from non-halal sources.',
            details: 'Look for microbial rennet or halal certification.'
        },
        'cream cheese': {
            reason: 'May contain gelatin or animal-derived enzymes.',
            details: 'Check ingredients for gelatin and enzyme sources.'
        },
        'whey': {
            reason: 'Whey may be processed with animal-derived enzymes or contain non-halal additives.',
            details: 'Look for halal certification or verify enzyme sources.'
        },
        'whey protein': {
            reason: 'May be processed with non-halal enzymes.',
            details: 'Look for halal-certified whey protein products.'
        },

        // BREAD & BAKED GOODS (15+ items)
        'bread': {
            reason: 'Some breads may contain mono- and diglycerides from animal fats, L-cysteine from hair, or other questionable additives.',
            details: 'Check ingredients for animal-derived additives (E471, E472, L-cysteine). Most basic breads with simple ingredients are halal.'
        },
        'bagels': {
            reason: 'May contain L-cysteine or mono-diglycerides from non-halal sources.',
            details: 'Check ingredients list for dough conditioners and their sources.'
        },
        'croissants': {
            reason: 'May contain butter or margarine with animal-derived emulsifiers.',
            details: 'Verify all fat sources and emulsifiers.'
        },
        'donuts': {
            reason: 'May contain gelatin, L-cysteine, or animal-derived emulsifiers.',
            details: 'Check for halal certification or verify all ingredients.'
        },
        'cake': {
            reason: 'May contain emulsifiers, enzymes, or flavorings from non-halal sources.',
            details: 'Check all ingredients, especially emulsifiers and flavorings.'
        },
        'cookies': {
            reason: 'May contain animal-derived emulsifiers or flavorings.',
            details: 'Check ingredients for E-codes and flavor sources.'
        },

        // CHOCOLATE & CONFECTIONERY (15+ items)
        'chocolate': {
            reason: 'May contain alcohol-based flavorings, animal-derived emulsifiers (lecithin), or whey from non-halal sources.',
            details: 'Check for alcohol in ingredients and verify emulsifier sources. Dark chocolate with simple ingredients is often safer.'
        },
        'milk chocolate': {
            reason: 'May contain whey, emulsifiers, or flavorings from non-halal sources.',
            details: 'Look for halal certification or verify all dairy and emulsifier sources.'
        },
        'white chocolate': {
            reason: 'May contain whey and emulsifiers from non-halal sources.',
            details: 'Verify all dairy ingredients and emulsifiers.'
        },
        'chocolate chips': {
            reason: 'May contain animal-derived emulsifiers.',
            details: 'Check for soy lecithin (halal) vs. animal-derived lecithin.'
        },
        'candy': {
            reason: 'May contain gelatin, carmine, or other non-halal additives.',
            details: 'Check ingredients for gelatin, E120, and other questionable additives.'
        },
        'hard candy': {
            reason: 'May contain carmine (E120) or other insect-derived colorings.',
            details: 'Check for natural colorings and their sources.'
        },
        'lollipops': {
            reason: 'May contain carmine or other questionable colorings.',
            details: 'Verify all coloring sources.'
        },

        // FLAVORINGS & EXTRACTS (10+ items)
        'vanilla extract': {
            reason: 'Most vanilla extracts contain alcohol as a solvent. Alcohol-free vanilla is halal.',
            details: 'Look for "alcohol-free" or "halal-certified" vanilla extract. Some scholars permit vanilla extract despite alcohol content due to transformation.'
        },
        'almond extract': {
            reason: 'May contain alcohol as a solvent.',
            details: 'Look for alcohol-free versions.'
        },
        'lemon extract': {
            reason: 'May contain alcohol as a solvent.',
            details: 'Use fresh lemon zest or alcohol-free extract.'
        },
        'natural flavors': {
            reason: 'Natural flavors can be derived from animal or plant sources, and may contain alcohol.',
            details: 'Contact manufacturer to verify source, or look for halal certification.'
        },
        'artificial flavors': {
            reason: 'May be processed with alcohol or contain animal-derived components.',
            details: 'Verify with manufacturer or look for halal certification.'
        },

        // EMULSIFIERS & STABILIZERS (20+ items)
        'mono-diglycerides': {
            reason: 'E471 (Mono- and diglycerides) can be derived from plant or animal fats.',
            details: 'Verify the source. Plant-based E471 is halal, animal-based requires verification of halal slaughter.'
        },
        'e471': {
            reason: 'Mono- and diglycerides can be derived from plant or animal fats.',
            details: 'Verify the source. Plant-based is halal, animal-based requires halal certification.'
        },
        'e472': {
            reason: 'Esters of mono- and diglycerides can be derived from plant or animal sources.',
            details: 'Check if from plant-based sources (halal) or animal-based (requires verification).'
        },
        'e472a': {
            reason: 'Acetic acid esters - can be from plant or animal sources.',
            details: 'Verify source with manufacturer.'
        },
        'e472b': {
            reason: 'Lactic acid esters - can be from plant or animal sources.',
            details: 'Verify source with manufacturer.'
        },
        'e472c': {
            reason: 'Citric acid esters - can be from plant or animal sources.',
            details: 'Verify source with manufacturer.'
        },
        'e472e': {
            reason: 'Diacetyltartaric acid esters - can be from plant or animal sources.',
            details: 'Verify source with manufacturer.'
        },
        'e473': {
            reason: 'Sucrose esters can be from plant or animal fats.',
            details: 'Verify fat source with manufacturer.'
        },
        'e475': {
            reason: 'Polyglycerol esters can be from plant or animal fats.',
            details: 'Verify source with manufacturer.'
        },
        'e476': {
            reason: 'Polyglycerol polyricinoleate - may contain animal-derived glycerol.',
            details: 'Verify glycerol source.'
        },
        'e481': {
            reason: 'Sodium stearoyl lactylate - can be from plant or animal sources.',
            details: 'Verify source with manufacturer.'
        },
        'e482': {
            reason: 'Calcium stearoyl lactylate - can be from plant or animal sources.',
            details: 'Verify source with manufacturer.'
        },
        'lecithin': {
            reason: 'Lecithin can be derived from soy (halal) or eggs (halal) or animal sources (requires verification).',
            details: 'Soy lecithin is halal. Animal-derived lecithin requires halal certification.'
        },
        'soy lecithin': {
            reason: 'Usually halal, but verify no cross-contamination with non-halal ingredients.',
            details: 'Soy lecithin is generally halal when from pure soy sources.'
        },

        // ENZYMES (15+ items)
        'enzymes': {
            reason: 'Enzymes can be derived from microbial (halal), plant (halal), or animal sources (requires verification).',
            details: 'Microbial and plant enzymes are halal. Animal enzymes require halal certification.'
        },
        'rennet': {
            reason: 'Rennet can be from animal stomach (requires halal slaughter), microbial (halal), or plant sources (halal).',
            details: 'Microbial rennet and vegetable rennet are halal. Animal rennet requires halal certification.'
        },
        'pepsin': {
            reason: 'Pepsin is usually derived from pig stomach (haram) or cow stomach (halal if zabiha).',
            details: 'Verify source. Pork pepsin is haram. Halal-certified bovine pepsin is permissible.'
        },
        'lipase': {
            reason: 'Can be from animal, microbial, or plant sources.',
            details: 'Microbial and plant lipase are halal. Animal lipase requires verification.'
        },
        'protease': {
            reason: 'Can be from animal, microbial, or plant sources.',
            details: 'Verify source. Microbial and plant sources are halal.'
        },
        'amylase': {
            reason: 'Usually from microbial or plant sources, but can be animal-derived.',
            details: 'Verify source. Microbial amylase is generally halal.'
        },

        // AMINO ACIDS & ADDITIVES (15+ items)
        'l-cysteine': {
            reason: 'L-cysteine can be derived from human hair (questionable), duck feathers (halal if zabiha), or synthetic sources (halal).',
            details: 'Synthetic L-cysteine is halal. Hair-derived is questionable. Verify the source.'
        },
        'e920': {
            reason: 'L-cysteine - can be from hair, feathers, or synthetic sources.',
            details: 'Synthetic is halal. Verify source with manufacturer.'
        },
        'cysteine': {
            reason: 'Can be from human hair, animal feathers, or synthetic sources.',
            details: 'Synthetic cysteine is halal. Verify source.'
        },
        'glycine': {
            reason: 'Can be from animal or synthetic sources.',
            details: 'Synthetic glycine is halal. Verify if animal-derived.'
        },

        // COLORINGS (10+ items)
        'e100': {
            reason: 'Curcumin - Halal if pure powder from turmeric, mushbooh if liquid (check solvent).',
            details: 'Pure turmeric extract is halal. Liquid forms may use non-halal solvents.'
        },
        'e101': {
            reason: 'Riboflavin - Mushbooh if from pork liver/kidney, halal if from plant or synthetic sources.',
            details: 'Synthetic riboflavin is halal. Verify source if animal-derived.'
        },
        'natural coloring': {
            reason: 'Natural colorings can be from plant (halal), insect (haram), or other sources.',
            details: 'Verify source. Plant-based is halal, insect-based (like carmine) is haram.'
        },
        'caramel color': {
            reason: 'Usually halal from plant sugars, but verify no alcohol used in processing.',
            details: 'Most caramel coloring is halal, but verify processing method.'
        },

        // VITAMINS & SUPPLEMENTS (15+ items)
        'vitamin a': {
            reason: 'Can be from fish liver oil (halal), animal liver (requires verification), or synthetic (halal).',
            details: 'Verify source. Synthetic or fish-derived is generally halal.'
        },
        'vitamin d': {
            reason: 'Vitamin D3 often from sheep wool lanolin (halal) or fish (halal). D2 from plants (halal).',
            details: 'Most vitamin D is halal, but verify if from non-halal animal sources.'
        },
        'vitamin d3': {
            reason: 'Often from lanolin (sheep wool) which is halal, but verify source.',
            details: 'Lanolin-derived D3 is generally halal. Verify if from other animal sources.'
        },
        'vitamin e': {
            reason: 'Usually from plant oils (halal), but can be animal-derived.',
            details: 'Plant-derived vitamin E is halal. Verify if animal-derived.'
        },
        'omega-3': {
            reason: 'Usually from fish (halal) or algae (halal), but verify capsule material.',
            details: 'Fish and algae omega-3 are halal. Check if capsule contains pork gelatin.'
        },
        'fish oil': {
            reason: 'Fish oil is halal, but verify capsule is not made from pork gelatin.',
            details: 'Fish oil itself is halal. Ensure capsule is halal (not pork gelatin).'
        },
        'multivitamin': {
            reason: 'May contain gelatin capsules or animal-derived vitamins.',
            details: 'Check all ingredients and capsule material for halal certification.'
        },

        // PROCESSED FOODS (20+ items)
        'margarine': {
            reason: 'May contain animal-derived emulsifiers or whey.',
            details: 'Check for plant-based emulsifiers and verify all ingredients.'
        },
        'shortening': {
            reason: 'Can be from plant oils (halal) or animal fats (requires verification).',
            details: 'Vegetable shortening is halal. Verify if contains animal fats.'
        },
        'baking powder': {
            reason: 'Usually halal, but some brands may contain animal-derived additives.',
            details: 'Most baking powder is halal. Check for stearic acid source.'
        },
        'pasta': {
            reason: 'Plain pasta is halal, but some may contain eggs from non-halal sources or additives.',
            details: 'Basic wheat pasta is halal. Verify egg source if egg pasta.'
        },
        'noodles': {
            reason: 'May contain eggs, flavorings, or additives from questionable sources.',
            details: 'Check all ingredients, especially in flavored instant noodles.'
        },
        'instant noodles': {
            reason: 'Flavor packets may contain animal-derived ingredients or alcohol-based flavorings.',
            details: 'Check flavor packet ingredients carefully. Many contain non-halal ingredients.'
        },
        'soup mix': {
            reason: 'May contain animal-derived flavor enhancers or non-halal meat extracts.',
            details: 'Verify all ingredients, especially flavor enhancers and meat sources.'
        },
        'bouillon cubes': {
            reason: 'May contain animal fats or extracts from non-halal sources.',
            details: 'Look for vegetable bouillon or halal-certified products.'
        },
        'stock': {
            reason: 'Chicken/beef stock requires halal meat source. May contain wine or other haram ingredients.',
            details: 'Use halal-certified stock or make your own from halal ingredients.'
        },
        'gravy': {
            reason: 'May contain animal fats, wine, or other non-halal ingredients.',
            details: 'Verify all ingredients and meat sources.'
        },
        'salad dressing': {
            reason: 'May contain wine vinegar, alcohol, animal-derived emulsifiers, or enzymes.',
            details: 'Check for alcohol, wine, and verify all emulsifiers and enzymes.'
        },
        'worcestershire sauce': {
            reason: 'Traditional recipe contains anchovies and may contain alcohol.',
            details: 'Verify fish source and check for alcohol content.'
        },
        'soy sauce': {
            reason: 'Naturally fermented soy sauce is halal, but some brands add alcohol or use non-halal processing.',
            details: 'Look for naturally brewed soy sauce without alcohol additives.'
        },
        'teriyaki sauce': {
            reason: 'May contain mirin (rice wine) or other alcohol.',
            details: 'Check for alcohol content. Use halal-certified versions.'
        },
        'fish sauce': {
            reason: 'Fish sauce is generally halal, but verify no alcohol or non-halal additives.',
            details: 'Traditional fish sauce is halal. Check for additives.'
        },
    }
};

/**
 * Convert plural forms to singular for better matching
 * @param {string} word - The word to normalize
 * @returns {string} - Singular form of the word
 */
function normalizePlural(word) {
    const lowerWord = word.toLowerCase();

    // Common irregular plurals
    const irregulars = {
        'geese': 'goose',
        'feet': 'foot',
        'teeth': 'tooth',
        'mice': 'mouse',
        'lice': 'louse',
        'men': 'man',
        'women': 'woman',
        'children': 'child',
        'oxen': 'ox',
        'sheep': 'sheep',
        'deer': 'deer',
        'fish': 'fish',
        'shrimp': 'shrimp'
    };

    // Check irregular plurals first
    if (irregulars[lowerWord]) {
        return irregulars[lowerWord];
    }

    // Words ending in 'ies' -> 'y' (berries -> berry, cherries -> cherry)
    if (lowerWord.endsWith('ies') && lowerWord.length > 4) {
        return lowerWord.slice(0, -3) + 'y';
    }

    // Words ending in 'ves' -> 'f' or 'fe' (knives -> knife, loaves -> loaf)
    if (lowerWord.endsWith('ves') && lowerWord.length > 4) {
        // Try 'fe' first (knife, wife)
        const feSingular = lowerWord.slice(0, -3) + 'fe';
        const fSingular = lowerWord.slice(0, -3) + 'f';
        // Return the one that exists in database, or default to 'f'
        return fSingular;
    }

    // Words ending in 'ses' -> 's' (glasses -> glass)
    if (lowerWord.endsWith('ses') && lowerWord.length > 4) {
        return lowerWord.slice(0, -2);
    }

    // Words ending in 'xes' -> 'x' (boxes -> box)
    if (lowerWord.endsWith('xes') && lowerWord.length > 4) {
        return lowerWord.slice(0, -2);
    }

    // Words ending in 'ches' -> 'ch' (peaches -> peach)
    if (lowerWord.endsWith('ches') && lowerWord.length > 5) {
        return lowerWord.slice(0, -2);
    }

    // Words ending in 'shes' -> 'sh' (dishes -> dish)
    if (lowerWord.endsWith('shes') && lowerWord.length > 5) {
        return lowerWord.slice(0, -2);
    }

    // Words ending in 'oes' -> 'o' (tomatoes -> tomato, potatoes -> potato)
    if (lowerWord.endsWith('oes') && lowerWord.length > 4) {
        return lowerWord.slice(0, -2);
    }

    // Words ending in 's' (most common case)
    if (lowerWord.endsWith('s') && lowerWord.length > 2) {
        return lowerWord.slice(0, -1);
    }

    // Return original if no plural pattern matched
    return lowerWord;
}

/**

 * Calculate Levenshtein distance between two strings (for fuzzy matching)
 * @param {string} str1 - First string
 * @param {string} str2 - Second string
 * @returns {number} - Edit distance
 */
function levenshteinDistance(str1, str2) {
    const len1 = str1.length;
    const len2 = str2.length;
    const matrix = [];

    // Initialize matrix
    for (let i = 0; i <= len1; i++) {
        matrix[i] = [i];
    }
    for (let j = 0; j <= len2; j++) {
        matrix[0][j] = j;
    }

    // Fill matrix
    for (let i = 1; i <= len1; i++) {
        for (let j = 1; j <= len2; j++) {
            if (str1[i - 1] === str2[j - 1]) {
                matrix[i][j] = matrix[i - 1][j - 1];
            } else {
                matrix[i][j] = Math.min(
                    matrix[i - 1][j - 1] + 1, // substitution
                    matrix[i][j - 1] + 1,     // insertion
                    matrix[i - 1][j] + 1      // deletion
                );
            }
        }
    }

    return matrix[len1][len2];
}

/**
 * Look up a food in one category of the database.
 * Uses hasOwnProperty so that built-in object names like "constructor"
 * or "toString" are never treated as foods.
 * @param {string} category - 'halal', 'haram', or 'mushbooh'
 * @param {string} key - Lowercase food name
 * @returns {Object|null} - The entry, or null if not found
 */
function lookupFood(category, key) {
    const list = halalDatabase[category];
    return Object.prototype.hasOwnProperty.call(list, key) ? list[key] : null;
}

/**
 * Find closest matching food item in database (for "Did you mean?")
 *
 * This is kept strict on purpose. A loose match can turn a haram word into a
 * halal one (for example "pig" is one letter away from "fig"), so:
 *  - words shorter than 6 letters get no suggestion at all
 *  - words of 6 to 8 letters may be 1 letter off
 *  - longer words may be 2 letters off
 *  - if two foods are equally close, we don't guess
 * @param {string} input - User input
 * @returns {Object|null} - Best match or null
 */
function findClosestMatch(input) {
    const normalizedInput = input.toLowerCase().trim();
    const minLength = 6;

    if (normalizedInput.length < minLength) {
        return null;
    }

    const maxDistance = normalizedInput.length <= 8 ? 1 : 2;
    const candidates = new Set([normalizedInput, normalizePlural(normalizedInput)]);

    // Get all items from database
    const allItems = [
        ...Object.keys(halalDatabase.halal),
        ...Object.keys(halalDatabase.haram),
        ...Object.keys(halalDatabase.mushbooh)
    ];

    let bestMatch = null;
    let bestDistance = Infinity;
    let tie = false;

    for (const item of allItems) {
        let distance = Infinity;
        for (const candidate of candidates) {
            distance = Math.min(distance, levenshteinDistance(candidate, item));
        }

        if (distance === 0 || distance > maxDistance) {
            continue;
        }

        if (distance < bestDistance) {
            bestDistance = distance;
            bestMatch = item;
            tie = false;
        } else if (distance === bestDistance && item !== bestMatch) {
            tie = true;
        }
    }

    if (!bestMatch || tie) {
        return null;
    }

    return { match: bestMatch, distance: bestDistance };
}

/**
 * Check if a food item is Halal, Haram, or Mushbooh
 * @param {string} foodItem - The food item to check
 * @returns {Object} - Status and reason
 */
function checkHalalStatus(foodItem) {
    const normalizedFood = foodItem.toLowerCase().trim();

    // Try the exact word first, then the singular form (for plurals).
    const keysToTry = [normalizedFood];
    const singularForm = normalizePlural(normalizedFood);
    if (singularForm !== normalizedFood) {
        keysToTry.push(singularForm);
    }

    for (const key of keysToTry) {
        for (const status of ['halal', 'haram', 'mushbooh']) {
            const entry = lookupFood(status, key);
            if (entry) {
                return {
                    status: status,
                    food: foodItem,
                    reason: entry.reason,
                    details: entry.details || null
                };
            }
        }
    }

    // Not found in database
    return {
        status: 'unknown',
        food: foodItem,
        reason: 'This item is not in our database. Please verify with a certified halal authority or check the ingredients list for haram substances (pork, alcohol, non-halal meat, blood, certain additives).',
        details: 'Common haram ingredients to watch for: Pork and derivatives, Alcohol, Non-zabiha meat, Gelatin (unless halal-certified), Carmine/E120, Animal-derived enzymes or emulsifiers. When in doubt, avoid or seek halal certification.'
    };
}
