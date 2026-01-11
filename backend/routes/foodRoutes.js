import express from 'express';
import { searchFood, getFoodById, calculateNutrition } from '../controllers/foodController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/search', searchFood);
router.get('/:id', getFoodById);
router.post('/calculate', protect, calculateNutrition);

export default router;

