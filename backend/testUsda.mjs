import axios from 'axios';

const API_KEY = '4tHj5s9JGNti9H1VjRaaLiSdGpOCQbOg4zNXbHQrits';

try {
  const res = await axios.get('https://api.nal.usda.gov/fdc/v1/foods/search', {
    params: {
      api_key: API_KEY,
      query: 'egg raw',
      dataType: ['Foundation', 'SR Legacy'],
      pageSize: 2
    },
    timeout: 10000
  });

  const food = res.data.foods[0];
  console.log('✅ USDA API working!');
  console.log('Food:', food.description);
  const cal = food.foodNutrients.find(n => n.nutrientId === 1008);
  const pro = food.foodNutrients.find(n => n.nutrientId === 1003);
  console.log('Calories per 100g:', cal?.value);
  console.log('Protein per 100g:', pro?.value);
} catch (e) {
  console.error('❌ Error:', e.response?.data || e.message);
}
