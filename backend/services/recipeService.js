const { generateRecipeIdea } = require('../ai/recipeGenerator');

function normalizeIngredient(name) {
  return (name || '').trim().toLowerCase();
}

function parseNumber(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}

function buildPantryMap(ingredients) {
  const map = new Map();
  for (const item of ingredients || []) {
    const name = normalizeIngredient(item.name);
    if (!name) continue;

    const quantity = parseNumber(item.quantity);
    const unit = item.unit?.trim() || '';

    if (!map.has(name)) {
      map.set(name, { name, quantity, unit });
    } else {
      const existing = map.get(name);
      existing.quantity = (existing.quantity || 0) + (quantity || 0);
      if (!existing.unit) existing.unit = unit;
    }
  }
  return map;
}

function compareIngredients(recipeIngredients, pantryMap, servings) {
  const missing = [];

  for (const ing of recipeIngredients) {
    const name = normalizeIngredient(ing.name);
    const requiredQty = typeof ing.quantity === 'number' ? ing.quantity * servings : null;
    const pantryItem = pantryMap.get(name);

    if (!pantryItem || pantryItem.quantity === null) {
      missing.push({ ...ing, quantity: requiredQty, unit: ing.unit, reason: 'missing' });
      continue;
    }

    if (pantryItem.unit && ing.unit && pantryItem.unit !== ing.unit) {
      missing.push({ ...ing, quantity: requiredQty, unit: ing.unit, reason: 'unit mismatch' });
      continue;
    }

    if (typeof requiredQty === 'number' && pantryItem.quantity < requiredQty) {
      missing.push({
        ...ing,
        quantity: requiredQty - pantryItem.quantity,
        unit: ing.unit,
        reason: 'not enough'
      });
    }
  }

  return missing;
}

function buildShoppingList(missing) {
  return missing.map((item) => ({
    name: item.name,
    quantity: item.quantity || 1,
    unit: item.unit || 'units',
    note: item.reason
  }));
}

function generateRecipe(input) {
  const {
    ingredients = [],
    budgetMode = 'low',
    servings = 2,
    mealType = 'now',
    allergies = [],
    customAllergy = ''
  } = input || {};

  const allergySet = new Set(allergies.map((a) => String(a).toLowerCase()));
  if (customAllergy && String(customAllergy).trim()) {
    allergySet.add(String(customAllergy).trim().toLowerCase());
  }

  const pantryMap = buildPantryMap(ingredients);

  const recipe = generateRecipeIdea({
    pantryMap,
    budgetMode,
    servings: Number(servings) || 2,
    mealType,
    allergySet
  });

  const missing = compareIngredients(recipe.ingredients, pantryMap, recipe.servings);
  const shoppingList = buildShoppingList(missing);

  return {
    recipe,
    shoppingList,
    preferences: {
      budgetMode,
      servings: recipe.servings,
      mealType,
      allergies: Array.from(allergySet)
    }
  };
}

module.exports = {
  generateRecipe
};
