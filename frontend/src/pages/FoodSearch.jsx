import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const FoodSearch = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [foods, setFoods] = useState([]);
  const [selectedFood, setSelectedFood] = useState(null);
  const [quantity, setQuantity] = useState(100);
  const [unit, setUnit] = useState('grams');
  const [calculatedNutrition, setCalculatedNutrition] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const { user, logout } = useAuth();

  useEffect(() => {
    if (!searchQuery.trim()) {
      setFoods([]);
      return;
    }

    const searchTimer = setTimeout(() => {
      searchFoods();
    }, 500);

    return () => clearTimeout(searchTimer);
  }, [searchQuery]);

  const searchFoods = async () => {
    if (!searchQuery.trim()) return;

    setLoading(true);
    try {
      const response = await api.get(`/foods/search?query=${encodeURIComponent(searchQuery)}`);
      setFoods(response.data);
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCalculate = async () => {
    if (!selectedFood) return;

    try {
      const response = await api.post('/foods/calculate', {
        foodId: selectedFood._id,
        quantity
      });
      setCalculatedNutrition(response.data);
    } catch (error) {
      console.error('Calculation error:', error);
    }
  };

  const handleSave = async () => {
    if (!selectedFood || !calculatedNutrition) return;

    setSaving(true);
    try {
      await api.post('/food-logs', {
        foodId: selectedFood._id,
        quantity,
        unit
      });
      alert('Food log saved successfully!');
      setSelectedFood(null);
      setQuantity(100);
      setCalculatedNutrition(null);
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to save food log');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-primary-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="text-2xl font-bold text-primary-600">NutriTrack</div>
            <div className="flex items-center space-x-4">
              <Link
                to="/customer/dashboard"
                className="text-gray-700 hover:text-primary-600 px-4 py-2 rounded-lg transition-colors"
              >
                Dashboard
              </Link>
              <span className="text-gray-600">Welcome, {user?.name}</span>
              <button
                onClick={logout}
                className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Search Food Items</h1>
          
          <div className="mb-6">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for food items (e.g., apple, rice, chicken)"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none text-lg"
            />
          </div>

          {loading && (
            <div className="text-center py-8 text-gray-500">Searching...</div>
          )}

          {foods.length > 0 && (
            <div className="space-y-3">
              <h2 className="text-lg font-semibold text-gray-700 mb-3">Search Results</h2>
              {foods.map((food) => (
                <div
                  key={food._id}
                  onClick={() => {
                    setSelectedFood(food);
                    setQuantity(100);
                    setCalculatedNutrition(null);
                  }}
                  className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                    selectedFood?._id === food._id
                      ? 'border-primary-500 bg-primary-50'
                      : 'border-gray-200 hover:border-primary-300 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="font-semibold text-gray-900">{food.name}</h3>
                      <p className="text-sm text-gray-600">
                        {food.calories} cal / 100g | P: {food.protein}g | C: {food.carbs}g | F: {food.fat}g
                      </p>
                    </div>
                    <div className="text-primary-600 font-semibold">→</div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {searchQuery && !loading && foods.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              No food items found. Try a different search term.
            </div>
          )}
        </div>

        {selectedFood && (
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Calculate Nutrition for {selectedFood.name}
            </h2>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Quantity
                </label>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(parseFloat(e.target.value) || 0)}
                  min="0.01"
                  step="0.01"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Unit
                </label>
                <select
                  value={unit}
                  onChange={(e) => setUnit(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                >
                  <option value="grams">Grams</option>
                  <option value="pieces">Pieces</option>
                </select>
              </div>
            </div>

            <button
              onClick={handleCalculate}
              className="w-full md:w-auto bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors mb-6"
            >
              Calculate Nutrition
            </button>

            {calculatedNutrition && (
              <div className="mt-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Nutrition Values</h3>
                <div className="grid md:grid-cols-4 gap-4 mb-6">
                  <div className="bg-primary-50 p-4 rounded-lg">
                    <div className="text-sm text-gray-600 mb-1">Calories</div>
                    <div className="text-2xl font-bold text-primary-700">
                      {Math.round(calculatedNutrition.nutrition.calories)}
                    </div>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="text-sm text-gray-600 mb-1">Protein</div>
                    <div className="text-2xl font-bold text-blue-700">
                      {calculatedNutrition.nutrition.protein.toFixed(1)}g
                    </div>
                  </div>
                  <div className="bg-orange-50 p-4 rounded-lg">
                    <div className="text-sm text-gray-600 mb-1">Carbs</div>
                    <div className="text-2xl font-bold text-orange-700">
                      {calculatedNutrition.nutrition.carbs.toFixed(1)}g
                    </div>
                  </div>
                  <div className="bg-yellow-50 p-4 rounded-lg">
                    <div className="text-sm text-gray-600 mb-1">Fat</div>
                    <div className="text-2xl font-bold text-yellow-700">
                      {calculatedNutrition.nutrition.fat.toFixed(1)}g
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-4 mb-6">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="text-sm text-gray-600 mb-1">Fiber</div>
                    <div className="text-xl font-semibold text-gray-700">
                      {calculatedNutrition.nutrition.fiber.toFixed(1)}g
                    </div>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="text-sm text-gray-600 mb-1">Sugar</div>
                    <div className="text-xl font-semibold text-gray-700">
                      {calculatedNutrition.nutrition.sugar.toFixed(1)}g
                    </div>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="text-sm text-gray-600 mb-1">Sodium</div>
                    <div className="text-xl font-semibold text-gray-700">
                      {calculatedNutrition.nutrition.sodium.toFixed(1)}mg
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleSave}
                  disabled={saving}
                  className="w-full bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {saving ? 'Saving...' : 'Save to Food Log'}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default FoodSearch;
