import FoodLog from '../models/FoodLog.js';
import Food from '../models/Food.js';
import { calculateNutritionForFood } from '../utils/calculateNutrition.js';

export const createFoodLog = async (req, res) => {
  try {
    const { foodId, quantity, unit, date } = req.body;

    if (!foodId || !quantity) {
      return res.status(400).json({ message: 'Food ID and quantity are required' });
    }

    const food = await Food.findById(foodId);
    if (!food) {
      return res.status(404).json({ message: 'Food not found' });
    }

    const nutrition = calculateNutritionForFood(food, quantity);

    const foodLog = await FoodLog.create({
      user: req.user._id,
      food: foodId,
      foodName: food.name,
      quantity,
      unit: unit || 'grams',
      date: date ? new Date(date) : new Date(),
      ...nutrition
    });

    const populatedLog = await FoodLog.findById(foodLog._id)
      .populate('food', 'name calories protein carbs fat');

    res.status(201).json(populatedLog);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getUserFoodLogs = async (req, res) => {
  try {
    const { date } = req.query;
    const query = { user: req.user._id };

    if (date) {
      const startDate = new Date(date);
      startDate.setHours(0, 0, 0, 0);
      const endDate = new Date(date);
      endDate.setHours(23, 59, 59, 999);
      query.date = { $gte: startDate, $lte: endDate };
    }

    const foodLogs = await FoodLog.find(query)
      .populate('food', 'name')
      .sort({ date: -1 });

    res.json(foodLogs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getDailyStats = async (req, res) => {
  try {
    const { date } = req.query;
    const targetDate = date ? new Date(date) : new Date();
    
    const startDate = new Date(targetDate);
    startDate.setHours(0, 0, 0, 0);
    const endDate = new Date(targetDate);
    endDate.setHours(23, 59, 59, 999);

    const foodLogs = await FoodLog.find({
      user: req.user._id,
      date: { $gte: startDate, $lte: endDate }
    });

    const stats = foodLogs.reduce((acc, log) => {
      acc.calories += log.calories;
      acc.protein += log.protein;
      acc.carbs += log.carbs;
      acc.fat += log.fat;
      acc.fiber += log.fiber || 0;
      acc.sugar += log.sugar || 0;
      acc.sodium += log.sodium || 0;
      return acc;
    }, {
      calories: 0,
      protein: 0,
      carbs: 0,
      fat: 0,
      fiber: 0,
      sugar: 0,
      sodium: 0
    });

    stats.protein = Math.round(stats.protein * 10) / 10;
    stats.carbs = Math.round(stats.carbs * 10) / 10;
    stats.fat = Math.round(stats.fat * 10) / 10;
    stats.fiber = Math.round(stats.fiber * 10) / 10;
    stats.sugar = Math.round(stats.sugar * 10) / 10;
    stats.sodium = Math.round(stats.sodium * 10) / 10;
    stats.calories = Math.round(stats.calories);

    res.json(stats);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteFoodLog = async (req, res) => {
  try {
    const foodLog = await FoodLog.findById(req.params.id);

    if (!foodLog) {
      return res.status(404).json({ message: 'Food log not found' });
    }

    if (foodLog.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await FoodLog.findByIdAndDelete(req.params.id);

    res.json({ message: 'Food log deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

