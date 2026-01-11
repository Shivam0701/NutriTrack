export const calculateNutrition = (per100gValue, userQuantity) => {
  if (!per100gValue || !userQuantity || userQuantity <= 0) {
    return 0;
  }
  return (per100gValue * userQuantity) / 100;
};

export const calculateNutritionForFood = (food, quantity) => {
  return {
    calories: calculateNutrition(food.calories, quantity),
    protein: calculateNutrition(food.protein, quantity),
    carbs: calculateNutrition(food.carbs, quantity),
    fat: calculateNutrition(food.fat, quantity),
    fiber: calculateNutrition(food.fiber || 0, quantity),
    sugar: calculateNutrition(food.sugar || 0, quantity),
    sodium: calculateNutrition(food.sodium || 0, quantity)
  };
};

