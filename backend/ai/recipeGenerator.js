const sampleCuriosities = [
  {
    type: 'health',
    text: 'Chickpeas are a great source of plant-based protein and fiber, which helps keep you full and supports digestion.'
  },
  {
    type: 'culture',
    text: 'Miso paste has been used in Japanese cuisine for over a thousand years and is prized for its umami depth and fermentation benefits.'
  },
  {
    type: 'culture',
    text: 'Turmeric has been used for centuries in traditional medicine for its anti-inflammatory properties.'
  },
  {
    type: 'culture',
    text: 'Olive oil is a cornerstone of Mediterranean cooking and was considered a symbol of health and vitality in ancient Greece.'
  }
];

const commonAllergens = {
  nuts: ['almond', 'cashew', 'walnut', 'peanut', 'hazelnut', 'pecan'],
  peanuts: ['peanut', 'peanut butter'],
  soy: ['soy', 'tofu', 'soy sauce', 'miso', 'tempeh'],
  gluten: ['wheat', 'barley', 'rye', 'pasta', 'bread', 'soy sauce'],
  sesame: ['sesame', 'tahini', 'sesame oil'],
  mushrooms: ['mushroom', 'shiitake', 'portobello'],
  garlic: ['garlic'],
  onion: ['onion', 'shallot', 'leek'],
  spicy: ['chili', 'hot sauce', 'jalapeño', 'cayenne']
};

const allergyReplacements = {
  nuts: { substitute: 'sunflower seeds', note: 'Use seeds instead of nuts for creaminess and crunch.' },
  peanuts: { substitute: 'sunflower seed butter', note: 'Swap peanut butter for sunflower seed butter.' },
  soy: { substitute: 'coconut aminos', note: 'Coconut aminos add umami without soy.' },
  gluten: { substitute: 'rice noodles', note: 'Use rice noodles or quinoa in place of wheat pasta.' },
  sesame: { substitute: 'pumpkin seeds', note: 'Pumpkin seeds add nuttiness without sesame.' },
  mushrooms: { substitute: 'eggplant', note: 'Eggplant provides a hearty texture similar to mushrooms.' },
  garlic: { substitute: 'asafoetida powder', note: 'A pinch of asafoetida gives a savory punch without garlic.' },
  onion: { substitute: 'fennel', note: 'Fennel can provide a sweet onion-like base.' },
  spicy: { substitute: 'smoked paprika', note: 'Smoked paprika adds warmth without heat.' }
};

function pickRandom(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function containsAllergen(name, allergySet) {
  const lower = name.toLowerCase();
  for (const allergen of allergySet) {
    const list = commonAllergens[allergen];
    if (!list) continue;
    if (list.some((keyword) => lower.includes(keyword))) {
      return allergen;
    }
  }
  return null;
}

function replaceAllergens(ingredient, allergySet) {
  const allergen = containsAllergen(ingredient.name, allergySet);
  if (!allergen) return ingredient;

  const replacement = allergyReplacements[allergen];
  if (!replacement) return ingredient;

  return {
    ...ingredient,
    name: replacement.substitute,
    note: replacement.note
  };
}

function generateRecipeIdea({ pantryMap, budgetMode, servings, mealType, allergySet }) {
  const safeIngredients = [];

  for (const [name] of pantryMap.entries()) {
    if (!containsAllergen(name, allergySet)) {
      safeIngredients.push(name);
    }
  }

  const baseOptions = [
    { name: 'quinoa', quantity: 160, unit: 'g' },
    { name: 'chickpeas', quantity: 200, unit: 'g' },
    { name: 'sweet potato', quantity: 250, unit: 'g' },
    { name: 'brown rice', quantity: 180, unit: 'g' }
  ];

  const creativeAddIns = {
    low: [
      { name: 'canned tomatoes', quantity: 400, unit: 'g' },
      { name: 'lentils', quantity: 200, unit: 'g' },
      { name: 'kale', quantity: 150, unit: 'g' }
    ],
    wow: [
      { name: 'avocado', quantity: 1, unit: 'unit' },
      { name: 'mango', quantity: 1, unit: 'unit' },
      { name: 'plant-based feta', quantity: 100, unit: 'g' },
      { name: 'saffron', quantity: 0.1, unit: 'g' }
    ]
  };

  const styleLabel = budgetMode === 'wow' ? 'Wow Factor Budget' : 'Low Budget';

  const core = pickRandom(baseOptions);
  const ingredients = [replaceAllergens(core, allergySet)];

  const extras = creativeAddIns[budgetMode === 'wow' ? 'wow' : 'low'];
  ingredients.push(replaceAllergens(pickRandom(extras), allergySet));
  ingredients.push(replaceAllergens(pickRandom(extras), allergySet));

  safeIngredients.slice(0, 3).forEach((name) => {
    if (!ingredients.some((ing) => ing.name === name)) {
      ingredients.push({ name, quantity: 80, unit: 'g' });
    }
  });

  const steps = [];
  steps.push('Gather and prep all ingredients: wash, chop, and measure as needed.');

  if (mealType === 'freezer') {
    steps.push('Cook grains/legumes until just tender, then drain and cool slightly.');
    steps.push('Sauté vegetables with spices, then mix in cooked base.');
    steps.push('Divide into freezer-safe containers once cooled; label with date.');
  } else {
    steps.push('Sauté aromatics until fragrant, then add vegetables and spices.');
    steps.push('Stir in the base ingredient and simmer until everything is warmed through.');
  }

  if (budgetMode === 'wow') {
    steps.push('Plate with layers of color and texture, finishing with a drizzle of sauce and fresh herbs.');
  } else {
    steps.push('Serve warm in bowls with a sprinkle of herbs or seeds.');
  }

  if (mealType === 'freezer') {
    steps.push('To reheat: thaw overnight and warm gently in a pan with a splash of water or broth.');
  }

  const difficulty = budgetMode === 'wow' ? 'medium' : 'easy';
  const prepTime = budgetMode === 'wow' ? 45 : 30;
  const calories = Math.round(400 + Math.random() * 200);
  const curiosity = pickRandom(sampleCuriosities);

  return {
    name: `${styleLabel} ${core.name} Bowl`,
    servings,
    budgetMode: styleLabel,
    mealType: mealType === 'freezer' ? 'Meal prep / freezer friendly' : 'Cook and eat now',
    difficulty,
    prepTime,
    caloriesPerServing: calories,
    ingredients,
    steps,
    curiosity: {
      title: 'Did You Know?',
      text: curiosity.text
    }
  };
}

module.exports = {
  generateRecipeIdea
};
