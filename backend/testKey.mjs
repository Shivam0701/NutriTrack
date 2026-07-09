import axios from 'axios';

const KEY = 'buZ0Q3TKEp0ErX6lNoiAUTLaySDRoshbKTBx2l6f';

try {
  const res = await axios.post(
    `https://api.nal.usda.gov/fdc/v1/foods/search`,
    { query: 'egg', dataType: ['Foundation', 'SR Legacy'], pageSize: 3 },
    { params: { api_key: KEY }, headers: { 'Content-Type': 'application/json' }, timeout: 10000 }
  );
  console.log('✅ API KEY VALID!');
  console.log('Total results available:', res.data.totalHits);
  res.data.foods.slice(0,3).forEach(f => {
    const cal = f.foodNutrients.find(n => n.nutrientId === 1008);
    const pro = f.foodNutrients.find(n => n.nutrientId === 1003);
    console.log(`  → ${f.description} | Cal: ${cal?.value} | Protein: ${pro?.value}g`);
  });
} catch(e) {
  console.error('❌ FAILED:', e.response?.data?.error?.message || e.message);
}
