import axios from 'axios';
import dotenv from 'dotenv';
dotenv.config();

const API_KEY = process.env.USDA_API_KEY;
const BASE_URL = 'https://api.nal.usda.gov/fdc/v1';

// USDA SR Legacy / Foundation nutrient IDs
const NID = {
  ENERGY:  1008,
  PROTEIN: 1003,
  CARBS:   1005,
  FAT:     1004,
  FIBER:   1079,
  SUGAR:   2000,
  SODIUM:  1093,
};

function getNutrient(nutrients, id) {
  const n = nutrients.find(n =>
    n.nutrientId === id ||
    n.nutrient?.id === id ||
    n.number === String(id)
  );
  if (!n) return 0;
  const v = parseFloat(n.value ?? n.amount ?? 0);
  return isNaN(v) ? 0 : Math.round(v * 10) / 10;
}

function normaliseToP100g(val, food) {
  // If USDA gives values per serving (not per 100g), scale them
  if (
    food.servingSize &&
    food.servingSize > 0 &&
    food.servingSize !== 100 &&
    String(food.servingSizeUnit || '').toLowerCase() === 'g'
  ) {
    return Math.round((val / food.servingSize) * 100 * 10) / 10;
  }
  return val;
}

function extractNutrition(food) {
  const n = food.foodNutrients || [];
  const raw = {
    calories: getNutrient(n, NID.ENERGY),
    protein:  getNutrient(n, NID.PROTEIN),
    carbs:    getNutrient(n, NID.CARBS),
    fat:      getNutrient(n, NID.FAT),
    fiber:    getNutrient(n, NID.FIBER),
    sugar:    getNutrient(n, NID.SUGAR),
    sodium:   getNutrient(n, NID.SODIUM),
  };
  // Normalise each field to per-100g
  return Object.fromEntries(
    Object.entries(raw).map(([k, v]) => [k, normaliseToP100g(v, food)])
  );
}

function getServingSize(food) {
  if (food.servingSize && String(food.servingSizeUnit || '').toLowerCase() === 'g') {
    return Math.round(food.servingSize);
  }
  return 100;
}

/**
 * Search USDA FoodData Central.
 * Returns array of food objects ready to be saved/returned, or null on failure.
 */
export const searchUSDAFood = async (query) => {
  if (!API_KEY || API_KEY.trim().length < 10) {
    console.warn('[USDA] No valid API key — skipping live search');
    return null;
  }

  try {
    console.log(`[USDA] Searching: "${query}"`);

    const res = await axios.post(
      `${BASE_URL}/foods/search`,
      {
        query,
        dataType: ['Foundation', 'SR Legacy'],
        pageSize: 10,
        pageNumber: 1,
        sortBy: 'dataType.keyword',
        sortOrder: 'asc',
      },
      {
        params: { api_key: API_KEY },
        headers: { 'Content-Type': 'application/json' },
        timeout: 10000,
      }
    );

    const foods = res.data?.foods;
    if (!foods?.length) {
      console.log('[USDA] No results');
      return null;
    }

    console.log(`[USDA] ${foods.length} results for "${query}"`);

    return foods.map(food => ({
      name:        food.description,
      description: food.foodCategory || food.additionalDescriptions || '',
      usdaId:      food.fdcId,
      servingSize: getServingSize(food),
      source:      'USDA',
      ...extractNutrition(food),
    }));

  } catch (err) {
    const msg = err.response?.data?.error?.message || err.response?.data || err.message;
    console.error('[USDA] Error:', JSON.stringify(msg));
    return null;
  }
};
