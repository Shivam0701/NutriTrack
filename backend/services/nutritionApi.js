import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const APP_ID = process.env.NUTRITION_API_ID;
const APP_KEY = process.env.NUTRITION_API_KEY;
const BASE_URL = 'https://api.edamam.com/api/nutrition-data';

export const fetchFoodFromAPI = async (foodName) => {
  try {
    if (!APP_ID || !APP_KEY) {
      throw new Error('Nutrition API credentials not configured');
    }

    const response = await axios.get(BASE_URL, {
      params: {
        app_id: APP_ID,
        app_key: APP_KEY,
        ingr: `100g ${foodName}`
      }
    });

    const data = response.data;
    
    if (!data || !data.totalNutrients) {
      return null;
    }

    const nutrition = {
      calories: Math.round(data.calories || 0),
      protein: Math.round(data.totalNutrients.PROCNT?.quantity || 0),
      carbs: Math.round(data.totalNutrients.CHOCDF?.quantity || 0),
      fat: Math.round(data.totalNutrients.FAT?.quantity || 0),
      fiber: Math.round(data.totalNutrients.FIBTG?.quantity || 0),
      sugar: Math.round(data.totalNutrients.SUGAR?.quantity || 0),
      sodium: Math.round(data.totalNutrients.NA?.quantity || 0)
    };

    return nutrition;
  } catch (error) {
    console.error('Error fetching from nutrition API:', error.message);
    return null;
  }
};

