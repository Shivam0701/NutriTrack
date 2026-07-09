import mongoose from 'mongoose';
import Food from './models/Food.js';
import dotenv from 'dotenv';

dotenv.config();

// Average weight per piece in grams
const servingSizes = {
  'Egg': 50,         // 1 large egg = ~50g
  'Eggs': 50,
  'Apple': 182,      // 1 medium apple = ~182g
  'Banana': 118,     // 1 medium banana = ~118g
  'Orange': 131,     // 1 medium orange = ~131g
  'Strawberries': 12,// 1 strawberry = ~12g
  'Mango': 336,      // 1 mango = ~336g
  'Grapes': 5,       // 1 grape = ~5g
  'Chicken Breast': 174, // 1 breast = ~174g
  'Salmon': 227,     // 1 fillet = ~227g
  'Tuna': 100,       // 1 can = ~100g
  'Potato': 213,     // 1 medium potato = ~213g
  'Sweet Potato': 130,// 1 medium = ~130g
  'Tomato': 123,     // 1 medium tomato = ~123g
  'Cucumber': 301,   // 1 medium cucumber = ~301g
  'Bell Pepper': 119,// 1 medium pepper = ~119g
  'Carrot': 61,      // 1 medium carrot = ~61g
  'Avocado': 201,    // 1 avocado = ~201g
  'Whole Wheat Bread': 28, // 1 slice = ~28g
};

const updateServingSizes = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/nutritrack');
    console.log('MongoDB connected');
    
    let updated = 0;
    
    for (const [foodName, servingSize] of Object.entries(servingSizes)) {
      const result = await Food.updateMany(
        { name: { $regex: foodName, $options: 'i' } },
        { $set: { servingSize } }
      );
      if (result.modifiedCount > 0) {
        console.log(`✅ Updated ${foodName}: ${servingSize}g per piece`);
        updated += result.modifiedCount;
      }
    }
    
    console.log(`\n✅ Successfully updated ${updated} food items with serving sizes!`);
    console.log('\nNow when users select "pieces":');
    console.log('- 1 egg = 50g worth of nutrition');
    console.log('- 1 apple = 182g worth of nutrition');
    console.log('- 1 banana = 118g worth of nutrition');
    console.log('- etc.');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
};

updateServingSizes();
