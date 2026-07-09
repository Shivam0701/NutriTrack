import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../services/api';

const NutritionBadge = ({ label, value, color }) => (
  <div className={`backdrop-blur-md bg-white/5 border border-white/10 p-4 rounded-xl`}>
    <div className="text-xs text-white/60 mb-1">{label}</div>
    <div className={`text-2xl font-bold ${color}`}>{value}</div>
  </div>
);

const FoodSearch = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [foods, setFoods] = useState([]);
  const [selectedFood, setSelectedFood] = useState(null);
  const [quantity, setQuantity] = useState(100);
  const [unit, setUnit] = useState('grams');
  const [calculatedNutrition, setCalculatedNutrition] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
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
        quantity,
        unit 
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
      await api.post('/food-logs', { foodId: selectedFood._id, quantity, unit });
      setSaved(true);
      setTimeout(() => {
        setSelectedFood(null);
        setQuantity(100);
        setCalculatedNutrition(null);
        setSaved(false);
      }, 1500);
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to save food log');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-900 via-dark-800 to-dark-700 text-white">
      {/* Glass Nav */}
      <nav className="backdrop-blur-md bg-white/5 border-b border-white/10 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="text-2xl font-bold bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent">
              NutriTrack
            </div>
            <div className="flex items-center space-x-4">
              <Link
                to="/customer/dashboard"
                className="backdrop-blur-md bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg transition-all border border-white/10"
              >
                📊 Dashboard
              </Link>
              <span className="text-white/70">Welcome, {user?.name}</span>
              <button
                onClick={logout}
                className="bg-gradient-to-r from-red-500 to-red-600 px-4 py-2 rounded-lg hover:from-red-600 hover:to-red-700 transition-all"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="backdrop-blur-lg bg-white/5 rounded-2xl border border-white/10 p-8 mb-8"
        >
          <h1 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
            🔍 Search Food Items
          </h1>

          <div className="mb-6 relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for food items (e.g., apple, rice, chicken)"
              className="w-full bg-white/10 border border-white/20 text-white placeholder-white/40 px-6 py-4 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none text-lg transition-all"
            />
            {loading && (
              <div className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40">
                Searching...
              </div>
            )}
          </div>

          <AnimatePresence>
            {foods.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="space-y-3"
              >
                <h2 className="text-lg font-semibold text-white/80 mb-3">Search Results</h2>
                {foods.map((food) => (
                  <motion.div
                    key={food._id}
                    whileHover={{ scale: 1.02 }}
                    onClick={() => {
                      setSelectedFood(food);
                      setQuantity(100);
                      setCalculatedNutrition(null);
                    }}
                    className={`p-4 rounded-xl cursor-pointer transition-all border-2 ${
                      selectedFood?._id === food._id
                        ? 'border-primary-500 bg-primary-500/20'
                        : 'border-white/10 bg-white/5 hover:border-primary-400/50 hover:bg-white/10'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <h3 className="font-semibold text-white text-lg">{food.name}</h3>
                        <p className="text-sm text-white/60 mt-1">
                          🔥 {food.calories} cal / 100g | 💪 P: {food.protein}g | 🌾 C: {food.carbs}g | 🧈 F: {food.fat}g
                        </p>
                      </div>
                      <div className="text-primary-400 text-xl">
                        {selectedFood?._id === food._id ? '✓' : '→'}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {searchQuery && !loading && foods.length === 0 && (
            <div className="text-center py-8 text-white/40">
              No food items found. Try a different search term.
            </div>
          )}
        </motion.div>

        {/* Calculator */}
        <AnimatePresence>
          {selectedFood && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="backdrop-blur-lg bg-white/5 rounded-2xl border border-white/10 p-8"
            >
              <h2 className="text-2xl font-bold text-white mb-6">
                Calculate Nutrition for <span className="text-primary-400">{selectedFood.name}</span>
              </h2>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-white/80 mb-2">Quantity</label>
                  <input
                    type="number"
                    value={quantity}
                    onChange={(e) => {
                      setQuantity(parseFloat(e.target.value) || 0);
                      setCalculatedNutrition(null);
                    }}
                    min="0.01"
                    step="0.01"
                    className="w-full bg-white/10 border border-white/20 text-white px-4 py-3 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-white/80 mb-2">Unit</label>
                  <select
                    value={unit}
                    onChange={(e) => setUnit(e.target.value)}
                    className="w-full bg-dark-700 border border-white/20 text-white px-4 py-3 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                  >
                    <option value="grams">Grams</option>
                    <option value="pieces">Pieces</option>
                  </select>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleCalculate}
                className="bg-gradient-to-r from-primary-500 to-primary-600 text-white px-8 py-3 rounded-xl font-semibold hover:from-primary-600 hover:to-primary-700 transition-all mb-6 shadow-lg shadow-primary-500/30"
              >
                ⚡ Calculate Nutrition
              </motion.button>

              <AnimatePresence>
                {calculatedNutrition && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                  >
                    <h3 className="text-xl font-semibold text-white mb-4">Nutrition Values</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                      <NutritionBadge label="Calories" value={`${Math.round(calculatedNutrition.nutrition.calories)}`} color="text-primary-400" />
                      <NutritionBadge label="Protein" value={`${calculatedNutrition.nutrition.protein.toFixed(1)}g`} color="text-blue-400" />
                      <NutritionBadge label="Carbs" value={`${calculatedNutrition.nutrition.carbs.toFixed(1)}g`} color="text-orange-400" />
                      <NutritionBadge label="Fat" value={`${calculatedNutrition.nutrition.fat.toFixed(1)}g`} color="text-yellow-400" />
                    </div>
                    <div className="grid grid-cols-3 gap-4 mb-6">
                      <NutritionBadge label="Fiber" value={`${calculatedNutrition.nutrition.fiber.toFixed(1)}g`} color="text-green-400" />
                      <NutritionBadge label="Sugar" value={`${calculatedNutrition.nutrition.sugar.toFixed(1)}g`} color="text-pink-400" />
                      <NutritionBadge label="Sodium" value={`${calculatedNutrition.nutrition.sodium.toFixed(1)}mg`} color="text-purple-400" />
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleSave}
                      disabled={saving || saved}
                      className={`w-full py-4 rounded-xl font-semibold text-white transition-all text-lg shadow-lg ${
                        saved
                          ? 'bg-gradient-to-r from-green-500 to-green-600 shadow-green-500/30'
                          : 'bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 shadow-green-500/30 disabled:opacity-50'
                      }`}
                    >
                      {saved ? '✅ Saved to Food Log!' : saving ? 'Saving...' : '💾 Save to Food Log'}
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default FoodSearch;
