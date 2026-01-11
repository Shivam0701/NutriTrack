import express from 'express';
import {
  getAllFoods,
  createFood,
  updateFood,
  deleteFood,
  getAllFoodLogs,
  getAllUsers,
  getAdminStats
} from '../controllers/adminController.js';
import { protect, adminOnly } from '../middleware/auth.js';

const router = express.Router();

router.use(protect, adminOnly);

router.get('/stats', getAdminStats);
router.get('/foods', getAllFoods);
router.post('/foods', createFood);
router.put('/foods/:id', updateFood);
router.delete('/foods/:id', deleteFood);
router.get('/food-logs', getAllFoodLogs);
router.get('/users', getAllUsers);

export default router;

