import mongoose from 'mongoose';
import Food from './models/Food.js';
import dotenv from 'dotenv';

dotenv.config();

const clearFoods = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/nutritrack');
    console.log('MongoDB connected');

    const count = await Food.countDocuments();
    await Food.deleteMany({});

    console.log(`✅ Deleted ${count} food items from database`);
    console.log('Database is now clean — foods will be fetched live from USDA API on search');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
};

clearFoods();
