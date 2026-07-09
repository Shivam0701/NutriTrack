import FoodLog from '../models/FoodLog.js';
import Food from '../models/Food.js';
import { calculateNutritionForFood } from '../utils/calculateNutrition.js';

export const createFoodLog = async (req, res) => {
  try {
    const { foodId, quantity, unit, date } = req.body;

    if (!foodId || !quantity || quantity <= 0) {
      return res.status(400).json({ message: 'Valid food ID and quantity are required' });
    }

    const food = await Food.findOne({ _id: foodId, isActive: true });
    if (!food) {
      return res.status(404).json({ message: 'Food not found' });
    }

    // Convert pieces to grams using per-piece serving size
    const selectedUnit = unit || 'grams';
    let actualGrams = quantity;
    if (selectedUnit === 'pieces') {
      actualGrams = quantity * (food.servingSize || 100);
    }

    const nutrition = calculateNutritionForFood(food, actualGrams);

    const foodLog = await FoodLog.create({
      user: req.user._id,
      food: foodId,
      foodName: food.name,
      quantity,
      unit: selectedUnit,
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
      .sort({ date: -1 })
      .lean();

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

    const result = await FoodLog.aggregate([
      {
        $match: {
          user: req.user._id,
          date: { $gte: startDate, $lte: endDate }
        }
      },
      {
        $group: {
          _id: null,
          calories: { $sum: '$calories' },
          protein: { $sum: '$protein' },
          carbs: { $sum: '$carbs' },
          fat: { $sum: '$fat' },
          fiber: { $sum: '$fiber' },
          sugar: { $sum: '$sugar' },
          sodium: { $sum: '$sodium' },
          count: { $sum: 1 }
        }
      }
    ]);

    const stats = result[0] || {
      calories: 0, protein: 0, carbs: 0, fat: 0,
      fiber: 0, sugar: 0, sodium: 0, count: 0
    };
    delete stats._id;

    // Round values
    Object.keys(stats).forEach(key => {
      if (key !== 'count') stats[key] = Math.round(stats[key] * 10) / 10;
    });
    stats.calories = Math.round(stats.calories);

    res.json(stats);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getWeeklyTrends = async (req, res) => {
  try {
    const days = parseInt(req.query.days) || 7;
    const endDate = new Date();
    endDate.setHours(23, 59, 59, 999);
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - (days - 1));
    startDate.setHours(0, 0, 0, 0);

    const result = await FoodLog.aggregate([
      {
        $match: {
          user: req.user._id,
          date: { $gte: startDate, $lte: endDate }
        }
      },
      {
        $group: {
          _id: {
            $dateToString: { format: '%Y-%m-%d', date: '$date' }
          },
          calories: { $sum: '$calories' },
          protein: { $sum: '$protein' },
          carbs: { $sum: '$carbs' },
          fat: { $sum: '$fat' }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    // Fill in missing days with zeros
    const trendsMap = {};
    result.forEach(r => { trendsMap[r._id] = r; });

    const trends = [];
    for (let i = 0; i < days; i++) {
      const d = new Date(startDate);
      d.setDate(d.getDate() + i);
      const key = d.toISOString().split('T')[0];
      trends.push({
        date: key,
        day: d.toLocaleDateString('en-US', { weekday: 'short' }),
        calories: Math.round(trendsMap[key]?.calories || 0),
        protein: Math.round((trendsMap[key]?.protein || 0) * 10) / 10,
        carbs: Math.round((trendsMap[key]?.carbs || 0) * 10) / 10,
        fat: Math.round((trendsMap[key]?.fat || 0) * 10) / 10
      });
    }

    res.json(trends);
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
