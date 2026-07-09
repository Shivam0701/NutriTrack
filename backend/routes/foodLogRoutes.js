import express from 'express';
import { 
  createFoodLog, 
  getUserFoodLogs, 
  getDailyStats,
  getWeeklyTrends,
  deleteFoodLog 
} from '../controllers/foodLogController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.post('/', createFoodLog);
router.get('/', getUserFoodLogs);
router.get('/stats', getDailyStats);
router.get('/trends', getWeeklyTrends);
router.delete('/:id', deleteFoodLog);

export default router;

