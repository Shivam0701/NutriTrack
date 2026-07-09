import Food from '../models/Food.js';
import { calculateNutritionForFood } from '../utils/calculateNutrition.js';
import { searchUSDAFood } from '../services/usdaApi.js';

export const searchFood = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query?.trim()) {
      return res.status(400).json({ message: 'Search query is required' });
    }

    const q = query.trim();

    // 1 ── Try full-text index (fastest)
    let results = await Food.find({ $text: { $search: q }, isActive: true }).limit(10).lean();

    // 2 ── Fallback: case-insensitive regex (catches partial matches)
    if (!results.length) {
      results = await Food.find({
        name: { $regex: q, $options: 'i' },
        isActive: true
      }).limit(10).lean();
    }

    if (results.length) return res.json(results);

    // 3 ── Live USDA API (only runs when a valid key is set)
    const usdaResults = await searchUSDAFood(q);

    if (usdaResults?.length) {
      const savedFoods = [];

      for (const item of usdaResults) {
        // Avoid duplicates by usdaId
        const existing = item.usdaId
          ? await Food.findOne({ usdaId: item.usdaId }).lean()
          : null;

        if (existing) {
          savedFoods.push(existing);
        } else {
          const saved = await Food.create({
            name:        item.name,
            description: item.description || '',
            calories:    item.calories    || 0,
            protein:     item.protein     || 0,
            carbs:       item.carbs       || 0,
            fat:         item.fat         || 0,
            fiber:       item.fiber       || 0,
            sugar:       item.sugar       || 0,
            sodium:      item.sodium      || 0,
            servingSize: item.servingSize || 100,
            usdaId:      item.usdaId,
            source:      'USDA',
            isActive:    true,
          });
          savedFoods.push(saved.toObject());
        }
      }

      return res.json(savedFoods);
    }

    // 4 ── Nothing found anywhere
    return res.json([]);

  } catch (error) {
    console.error('searchFood error:', error.message);
    res.status(500).json({ message: error.message });
  }
};

export const getFoodById = async (req, res) => {
  try {
    const food = await Food.findById(req.params.id).lean();
    if (!food) return res.status(404).json({ message: 'Food not found' });
    res.json(food);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const calculateNutrition = async (req, res) => {
  try {
    const { foodId, quantity, unit } = req.body;

    if (!foodId || !quantity || quantity <= 0) {
      return res.status(400).json({ message: 'Valid food ID and quantity are required' });
    }

    const food = await Food.findById(foodId).lean();
    if (!food) return res.status(404).json({ message: 'Food not found' });

    // pieces → grams conversion
    const actualGrams = unit === 'pieces'
      ? quantity * (food.servingSize || 100)
      : quantity;

    const nutrition = calculateNutritionForFood(food, actualGrams);

    res.json({
      food: { _id: food._id, name: food.name },
      quantity,
      unit: unit || 'grams',
      actualGrams,
      nutrition,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
