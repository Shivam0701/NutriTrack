import mongoose from 'mongoose';
import Food from './models/Food.js';
import dotenv from 'dotenv';
dotenv.config();

// All values per 100g — sourced from USDA FoodData Central (SR Legacy)
const foods = [
  // ── FRUITS ─────────────────────────────────────────────────────────────
  { name:'Apple (raw)',          calories:52,  protein:0.26, carbs:13.8, fat:0.17, fiber:2.4, sugar:10.4, sodium:1,   servingSize:182 },
  { name:'Banana (raw)',         calories:89,  protein:1.09, carbs:22.8, fat:0.33, fiber:2.6, sugar:12.2, sodium:1,   servingSize:118 },
  { name:'Orange (raw)',         calories:47,  protein:0.94, carbs:11.8, fat:0.12, fiber:2.4, sugar:9.4,  sodium:0,   servingSize:131 },
  { name:'Strawberry (raw)',     calories:32,  protein:0.67, carbs:7.7,  fat:0.30, fiber:2.0, sugar:4.9,  sodium:1,   servingSize:12  },
  { name:'Mango (raw)',          calories:60,  protein:0.82, carbs:15.0, fat:0.38, fiber:1.6, sugar:13.7, sodium:1,   servingSize:336 },
  { name:'Grapes (raw)',         calories:69,  protein:0.72, carbs:18.1, fat:0.16, fiber:0.9, sugar:15.5, sodium:2,   servingSize:5   },
  { name:'Watermelon (raw)',     calories:30,  protein:0.61, carbs:7.6,  fat:0.15, fiber:0.4, sugar:6.2,  sodium:1,   servingSize:286 },
  { name:'Pineapple (raw)',      calories:50,  protein:0.54, carbs:13.1, fat:0.12, fiber:1.4, sugar:9.9,  sodium:1,   servingSize:84  },
  { name:'Peach (raw)',          calories:39,  protein:0.91, carbs:9.5,  fat:0.25, fiber:1.5, sugar:8.4,  sodium:0,   servingSize:150 },
  { name:'Pomegranate (raw)',    calories:83,  protein:1.67, carbs:18.7, fat:1.17, fiber:4.0, sugar:13.7, sodium:3,   servingSize:282 },

  // ── VEGETABLES ─────────────────────────────────────────────────────────
  { name:'Broccoli (raw)',       calories:34,  protein:2.82, carbs:6.6,  fat:0.37, fiber:2.6, sugar:1.7,  sodium:33,  servingSize:91  },
  { name:'Spinach (raw)',        calories:23,  protein:2.86, carbs:3.6,  fat:0.39, fiber:2.2, sugar:0.4,  sodium:79,  servingSize:30  },
  { name:'Carrot (raw)',         calories:41,  protein:0.93, carbs:9.6,  fat:0.24, fiber:2.8, sugar:4.7,  sodium:69,  servingSize:61  },
  { name:'Tomato (raw)',         calories:18,  protein:0.88, carbs:3.9,  fat:0.20, fiber:1.2, sugar:2.6,  sodium:5,   servingSize:123 },
  { name:'Cucumber (raw)',       calories:15,  protein:0.65, carbs:3.6,  fat:0.11, fiber:0.5, sugar:1.7,  sodium:2,   servingSize:301 },
  { name:'Bell Pepper (raw)',    calories:31,  protein:0.99, carbs:6.0,  fat:0.30, fiber:2.1, sugar:4.2,  sodium:4,   servingSize:119 },
  { name:'Onion (raw)',          calories:40,  protein:1.10, carbs:9.3,  fat:0.10, fiber:1.7, sugar:4.2,  sodium:4,   servingSize:110 },
  { name:'Garlic (raw)',         calories:149, protein:6.36, carbs:33.1, fat:0.50, fiber:2.1, sugar:1.0,  sodium:17,  servingSize:3   },
  { name:'Mushroom (raw)',       calories:22,  protein:3.09, carbs:3.3,  fat:0.34, fiber:1.0, sugar:2.0,  sodium:5,   servingSize:96  },
  { name:'Kale (raw)',           calories:49,  protein:4.28, carbs:8.8,  fat:0.93, fiber:3.6, sugar:2.3,  sodium:38,  servingSize:67  },
  { name:'Sweet Corn (raw)',     calories:86,  protein:3.27, carbs:19.0, fat:1.35, fiber:2.7, sugar:3.2,  sodium:15,  servingSize:77  },
  { name:'Green Peas (raw)',     calories:81,  protein:5.42, carbs:14.5, fat:0.40, fiber:5.1, sugar:5.7,  sodium:5,   servingSize:98  },

  // ── PROTEINS ───────────────────────────────────────────────────────────
  { name:'Chicken Breast (cooked)', calories:165, protein:31.0, carbs:0,   fat:3.6,  fiber:0, sugar:0,   sodium:74,  servingSize:174 },
  { name:'Chicken Thigh (cooked)', calories:209, protein:26.0, carbs:0,   fat:10.9, fiber:0, sugar:0,   sodium:79,  servingSize:109 },
  { name:'Salmon (raw)',          calories:208, protein:20.4, carbs:0,   fat:13.4, fiber:0, sugar:0,   sodium:59,  servingSize:227 },
  { name:'Tuna (canned in water)',calories:116, protein:25.5, carbs:0,   fat:0.82, fiber:0, sugar:0,   sodium:247, servingSize:100 },
  { name:'Egg (whole raw)',       calories:143, protein:12.6, carbs:0.72,fat:9.51, fiber:0, sugar:0.37,sodium:142, servingSize:50  },
  { name:'Egg White (raw)',       calories:52,  protein:10.9, carbs:0.73,fat:0.17, fiber:0, sugar:0.73,sodium:166, servingSize:33  },
  { name:'Beef (ground 80/20)',   calories:254, protein:17.2, carbs:0,   fat:20.0, fiber:0, sugar:0,   sodium:75,  servingSize:85  },
  { name:'Shrimp (cooked)',       calories:99,  protein:24.0, carbs:0.27,fat:0.28, fiber:0, sugar:0,   sodium:148, servingSize:85  },
  { name:'Tofu (firm)',           calories:76,  protein:8.08, carbs:1.87,fat:4.78, fiber:0.3,sugar:0.62,sodium:7,  servingSize:126 },
  { name:'Turkey Breast (cooked)',calories:135, protein:30.1, carbs:0,   fat:1.0,  fiber:0, sugar:0,   sodium:70,  servingSize:85  },

  // ── DAIRY ──────────────────────────────────────────────────────────────
  { name:'Whole Milk',            calories:61,  protein:3.15, carbs:4.80,fat:3.27, fiber:0, sugar:5.05,sodium:43,  servingSize:244 },
  { name:'Greek Yogurt (plain)',  calories:59,  protein:10.2, carbs:3.60,fat:0.39, fiber:0, sugar:3.24,sodium:36,  servingSize:200 },
  { name:'Cheddar Cheese',        calories:403, protein:24.9, carbs:1.28,fat:33.1, fiber:0, sugar:0.48,sodium:621, servingSize:28  },
  { name:'Cottage Cheese (2%)',   calories:84,  protein:11.1, carbs:3.38,fat:2.30, fiber:0, sugar:2.67,sodium:321, servingSize:113 },
  { name:'Butter (salted)',       calories:717, protein:0.85, carbs:0.06,fat:81.1, fiber:0, sugar:0.06,sodium:576, servingSize:14  },
  { name:'Mozzarella Cheese',     calories:280, protein:27.5, carbs:2.19,fat:17.1, fiber:0, sugar:1.03,sodium:627, servingSize:28  },

  // ── GRAINS & STARCHES ──────────────────────────────────────────────────
  { name:'White Rice (cooked)',   calories:130, protein:2.69, carbs:28.2,fat:0.28, fiber:0.4,sugar:0,   sodium:1,   servingSize:186 },
  { name:'Brown Rice (cooked)',   calories:112, protein:2.32, carbs:23.5,fat:0.83, fiber:1.8, sugar:0.35,sodium:1,  servingSize:202 },
  { name:'Oats (dry)',            calories:389, protein:16.9, carbs:66.3,fat:6.90, fiber:10.6,sugar:0.99,sodium:2,  servingSize:40  },
  { name:'Whole Wheat Bread',     calories:247, protein:13.0, carbs:41.3,fat:3.44, fiber:6.0, sugar:6.0, sodium:491,servingSize:28  },
  { name:'White Bread',           calories:265, protein:9.0,  carbs:49.2,fat:3.29, fiber:2.3, sugar:5.7, sodium:491,servingSize:25  },
  { name:'Pasta (cooked)',        calories:131, protein:5.0,  carbs:25.1,fat:1.06, fiber:1.8, sugar:0.56,sodium:1,  servingSize:140 },
  { name:'Quinoa (cooked)',       calories:120, protein:4.40, carbs:21.3,fat:1.92, fiber:2.8, sugar:0.87,sodium:7,  servingSize:185 },
  { name:'Sweet Potato (baked)',  calories:90,  protein:2.01, carbs:20.7,fat:0.15, fiber:3.3, sugar:6.48,sodium:36, servingSize:114 },
  { name:'Potato (baked)',        calories:93,  protein:2.54, carbs:21.1,fat:0.15, fiber:2.2, sugar:1.0, sodium:6,  servingSize:173 },

  // ── LEGUMES ────────────────────────────────────────────────────────────
  { name:'Black Beans (cooked)', calories:132, protein:8.86, carbs:23.7,fat:0.54, fiber:8.7, sugar:0.32,sodium:1,  servingSize:172 },
  { name:'Chickpeas (cooked)',   calories:164, protein:8.86, carbs:27.4,fat:2.59, fiber:7.6, sugar:4.80,sodium:7,  servingSize:164 },
  { name:'Lentils (cooked)',     calories:116, protein:9.02, carbs:20.1,fat:0.38, fiber:7.9, sugar:1.80,sodium:2,  servingSize:198 },
  { name:'Kidney Beans (cooked)',calories:127, protein:8.67, carbs:22.8,fat:0.50, fiber:6.4, sugar:0.32,sodium:2,  servingSize:177 },
  { name:'Peanut Butter',        calories:588, protein:25.1, carbs:20.1,fat:50.4, fiber:6.0, sugar:9.22,sodium:429,servingSize:32  },
  { name:'Edamame (cooked)',     calories:121, protein:11.9, carbs:8.91,fat:5.20, fiber:5.2, sugar:2.18,sodium:6,  servingSize:155 },

  // ── NUTS & SEEDS ───────────────────────────────────────────────────────
  { name:'Almonds (raw)',        calories:579, protein:21.2, carbs:21.7,fat:49.9, fiber:12.5,sugar:4.35,sodium:1,  servingSize:28  },
  { name:'Walnuts (raw)',        calories:654, protein:15.2, carbs:13.7,fat:65.2, fiber:6.7, sugar:2.61,sodium:2,  servingSize:28  },
  { name:'Cashews (raw)',        calories:553, protein:18.2, carbs:30.2,fat:43.8, fiber:3.3, sugar:5.91,sodium:12, servingSize:28  },
  { name:'Chia Seeds',           calories:486, protein:16.5, carbs:42.1,fat:30.7, fiber:34.4,sugar:0,   sodium:16, servingSize:10  },
  { name:'Flaxseeds',            calories:534, protein:18.3, carbs:28.9,fat:42.2, fiber:27.3,sugar:1.55,sodium:30, servingSize:10  },
  { name:'Sunflower Seeds',      calories:584, protein:20.8, carbs:20.0,fat:51.5, fiber:8.6, sugar:2.62,sodium:9,  servingSize:28  },

  // ── FATS & OILS ────────────────────────────────────────────────────────
  { name:'Olive Oil',            calories:884, protein:0,    carbs:0,   fat:100,  fiber:0, sugar:0,   sodium:2,   servingSize:14  },
  { name:'Avocado (raw)',        calories:160, protein:2.0,  carbs:8.53,fat:14.7, fiber:6.7, sugar:0.66,sodium:7,  servingSize:201 },
  { name:'Coconut Oil',          calories:862, protein:0,    carbs:0,   fat:100,  fiber:0, sugar:0,   sodium:0,   servingSize:14  },

  // ── SNACKS & SWEETS ────────────────────────────────────────────────────
  { name:'Dark Chocolate (70%)', calories:598, protein:7.79, carbs:45.9,fat:42.6, fiber:10.9,sugar:24.0,sodium:20, servingSize:41  },
  { name:'Honey',                calories:304, protein:0.30, carbs:82.4,fat:0,    fiber:0.2, sugar:82.1,sodium:4,  servingSize:21  },

  // ── BEVERAGES ──────────────────────────────────────────────────────────
  { name:'Orange Juice (fresh)', calories:45,  protein:0.70, carbs:10.4,fat:0.20, fiber:0.2, sugar:8.40,sodium:1,  servingSize:240 },
  { name:'Whole Milk (drink)',   calories:61,  protein:3.15, carbs:4.80,fat:3.27, fiber:0,   sugar:5.05,sodium:43, servingSize:240 },
];

const seedFoods = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/nutritrack');
    console.log('MongoDB connected');

    await Food.deleteMany({});
    console.log('Cleared existing foods');

    const docs = foods.map(f => ({ ...f, source: 'MANUAL', isActive: true }));
    await Food.insertMany(docs);

    console.log(`\n✅ Seeded ${docs.length} foods (USDA SR Legacy values)`);
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
};

seedFoods();
