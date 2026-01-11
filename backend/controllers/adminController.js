import Food from '../models/Food.js';
import FoodLog from '../models/FoodLog.js';
import User from '../models/User.js';

export const getAllFoods = async (req, res) => {
  try {
    const { page = 1, limit = 20, search = '' } = req.query;
    const query = search 
      ? { $text: { $search: search } }
      : {};

    const foods = await Food.find(query)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Food.countDocuments(query);

    res.json({
      foods,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createFood = async (req, res) => {
  try {
    const { name, description, calories, protein, carbs, fat, fiber, sugar, sodium } = req.body;

    if (!name || calories === undefined || protein === undefined || carbs === undefined || fat === undefined) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    const food = await Food.create({
      name,
      description,
      calories,
      protein,
      carbs,
      fat,
      fiber: fiber || 0,
      sugar: sugar || 0,
      sodium: sodium || 0,
      source: 'MANUAL'
    });

    res.status(201).json(food);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateFood = async (req, res) => {
  try {
    const { name, description, calories, protein, carbs, fat, fiber, sugar, sodium } = req.body;

    const food = await Food.findById(req.params.id);
    if (!food) {
      return res.status(404).json({ message: 'Food not found' });
    }

    food.name = name || food.name;
    food.description = description !== undefined ? description : food.description;
    food.calories = calories !== undefined ? calories : food.calories;
    food.protein = protein !== undefined ? protein : food.protein;
    food.carbs = carbs !== undefined ? carbs : food.carbs;
    food.fat = fat !== undefined ? fat : food.fat;
    food.fiber = fiber !== undefined ? fiber : food.fiber;
    food.sugar = sugar !== undefined ? sugar : food.sugar;
    food.sodium = sodium !== undefined ? sodium : food.sodium;

    await food.save();

    res.json(food);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteFood = async (req, res) => {
  try {
    const food = await Food.findById(req.params.id);
    if (!food) {
      return res.status(404).json({ message: 'Food not found' });
    }

    food.isActive = false;
    await food.save();

    res.json({ message: 'Food deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllFoodLogs = async (req, res) => {
  try {
    const { page = 1, limit = 50, userId, date } = req.query;
    const query = {};

    if (userId) {
      query.user = userId;
    }

    if (date) {
      const startDate = new Date(date);
      startDate.setHours(0, 0, 0, 0);
      const endDate = new Date(date);
      endDate.setHours(23, 59, 59, 999);
      query.date = { $gte: startDate, $lte: endDate };
    }

    const foodLogs = await FoodLog.find(query)
      .populate('user', 'name email')
      .populate('food', 'name')
      .sort({ date: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await FoodLog.countDocuments(query);

    res.json({
      foodLogs,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({ role: 'CUSTOMER' })
      .select('-password')
      .sort({ createdAt: -1 });

    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAdminStats = async (req, res) => {
  try {
    const totalFoods = await Food.countDocuments({ isActive: true });
    const totalUsers = await User.countDocuments({ role: 'CUSTOMER' });
    const totalLogs = await FoodLog.countDocuments();

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayLogs = await FoodLog.countDocuments({ date: { $gte: today } });

    res.json({
      totalFoods,
      totalUsers,
      totalLogs,
      todayLogs
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

