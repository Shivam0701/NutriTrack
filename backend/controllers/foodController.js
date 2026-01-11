import Food from '../models/Food.js';
import { calculateNutritionForFood } from '../utils/calculateNutrition.js';
import { fetchFoodFromAPI } from '../services/nutritionApi.js';

export const searchFood = async (req, res) => {
  try {
    const { query } = req.query;

    if (!query) {
      return res.status(400).json({ message: 'Search query is required' });
    }

    const foods = await Food.find({
      $text: { $search: query },
      isActive: true
    }).limit(10);

    if (foods.length > 0) {
      return res.json(foods);
    }

    const apiNutrition = await fetchFoodFromAPI(query);
    
    if (apiNutrition) {
      const newFood = await Food.create({
        name: query,
        ...apiNutrition,
        source: 'API'
      });
      return res.json([newFood]);
    }

    res.json([]);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getFoodById = async (req, res) => {
  try {
    const food = await Food.findById(req.params.id);
    
    if (!food) {
      return res.status(404).json({ message: 'Food not found' });
    }

    res.json(food);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const calculateNutrition = async (req, res) => {
  try {
    const { foodId, quantity } = req.body;

    if (!foodId || !quantity) {
      return res.status(400).json({ message: 'Food ID and quantity are required' });
    }

    const food = await Food.findById(foodId);
    if (!food) {
      return res.status(404).json({ message: 'Food not found' });
    }

    const calculated = calculateNutritionForFood(food, quantity);

    res.json({
      food: {
        _id: food._id,
        name: food.name
      },
      quantity,
      nutrition: calculated
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

