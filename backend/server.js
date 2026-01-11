import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes.js';
import foodRoutes from './routes/foodRoutes.js';
import foodLogRoutes from './routes/foodLogRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import { seedAdmin } from './utils/seedAdmin.js';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/nutritrack')
  .then(() => {
    console.log('MongoDB connected');
    seedAdmin();
  })
  .catch((error) => {
    console.error('MongoDB connection error:', error);
  });

app.use('/api/auth', authRoutes);
app.use('/api/foods', foodRoutes);
app.use('/api/food-logs', foodLogRoutes);
app.use('/api/admin', adminRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'NutriTrack API is running' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

