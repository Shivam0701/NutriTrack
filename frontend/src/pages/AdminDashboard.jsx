import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [foods, setFoods] = useState([]);
  const [foodLogs, setFoodLogs] = useState([]);
  const [activeTab, setActiveTab] = useState('stats');
  const [loading, setLoading] = useState(true);
  const [editingFood, setEditingFood] = useState(null);
  const [showFoodForm, setShowFoodForm] = useState(false);
  const [foodForm, setFoodForm] = useState({
    name: '',
    description: '',
    calories: '',
    protein: '',
    carbs: '',
    fat: '',
    fiber: '',
    sugar: '',
    sodium: ''
  });
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchStats();
    if (activeTab === 'foods') fetchFoods();
    if (activeTab === 'logs') fetchFoodLogs();
  }, [activeTab]);

  const fetchStats = async () => {
    try {
      const response = await api.get('/admin/stats');
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchFoods = async () => {
    try {
      const response = await api.get('/admin/foods?limit=50');
      setFoods(response.data.foods);
    } catch (error) {
      console.error('Error fetching foods:', error);
    }
  };

  const fetchFoodLogs = async () => {
    try {
      const response = await api.get('/admin/food-logs?limit=50');
      setFoodLogs(response.data.foodLogs);
    } catch (error) {
      console.error('Error fetching food logs:', error);
    }
  };

  const handleDeleteFood = async (foodId) => {
    if (!window.confirm('Are you sure you want to delete this food item?')) return;

    try {
      await api.delete(`/admin/foods/${foodId}`);
      fetchFoods();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to delete food');
    }
  };

  const handleEditFood = (food) => {
    setEditingFood(food);
    setFoodForm({
      name: food.name || '',
      description: food.description || '',
      calories: food.calories || '',
      protein: food.protein || '',
      carbs: food.carbs || '',
      fat: food.fat || '',
      fiber: food.fiber || '',
      sugar: food.sugar || '',
      sodium: food.sodium || ''
    });
    setShowFoodForm(true);
  };

  const handleSubmitFood = async (e) => {
    e.preventDefault();
    try {
      if (editingFood) {
        await api.put(`/admin/foods/${editingFood._id}`, foodForm);
      } else {
        await api.post('/admin/foods', foodForm);
      }
      setShowFoodForm(false);
      setEditingFood(null);
      setFoodForm({
        name: '',
        description: '',
        calories: '',
        protein: '',
        carbs: '',
        fat: '',
        fiber: '',
        sugar: '',
        sodium: ''
      });
      fetchFoods();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to save food');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-primary-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="text-2xl font-bold text-primary-600">NutriTrack Admin</div>
            <div className="flex items-center space-x-4">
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-lg mb-6">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              <button
                onClick={() => setActiveTab('stats')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'stats'
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Statistics
              </button>
              <button
                onClick={() => setActiveTab('foods')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'foods'
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Manage Foods
              </button>
              <button
                onClick={() => setActiveTab('logs')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'logs'
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Food Logs
              </button>
            </nav>
          </div>
        </div>

        {loading && activeTab === 'stats' ? (
          <div className="text-center py-12 text-gray-500">Loading...</div>
        ) : (
          <>
            {activeTab === 'stats' && stats && (
              <div className="grid md:grid-cols-4 gap-6 mb-8">
                <div className="bg-white p-6 rounded-xl shadow-lg">
                  <div className="text-sm text-gray-600 mb-2">Total Foods</div>
                  <div className="text-3xl font-bold text-primary-600">{stats.totalFoods}</div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-lg">
                  <div className="text-sm text-gray-600 mb-2">Total Users</div>
                  <div className="text-3xl font-bold text-blue-600">{stats.totalUsers}</div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-lg">
                  <div className="text-sm text-gray-600 mb-2">Total Logs</div>
                  <div className="text-3xl font-bold text-orange-600">{stats.totalLogs}</div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-lg">
                  <div className="text-sm text-gray-600 mb-2">Today's Logs</div>
                  <div className="text-3xl font-bold text-green-600">{stats.todayLogs}</div>
                </div>
              </div>
            )}

            {activeTab === 'foods' && (
              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">Food Items</h2>
                  <button
                    onClick={() => {
                      setEditingFood(null);
                      setFoodForm({
                        name: '',
                        description: '',
                        calories: '',
                        protein: '',
                        carbs: '',
                        fat: '',
                        fiber: '',
                        sugar: '',
                        sodium: ''
                      });
                      setShowFoodForm(true);
                    }}
                    className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors"
                  >
                    Add Food
                  </button>
                </div>

                {showFoodForm && (
                  <div className="mb-6 p-6 bg-gray-50 rounded-lg">
                    <h3 className="text-lg font-semibold mb-4">
                      {editingFood ? 'Edit Food' : 'Add New Food'}
                    </h3>
                    <form onSubmit={handleSubmitFood} className="grid md:grid-cols-2 gap-4">
                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
                        <input
                          type="text"
                          value={foodForm.name}
                          onChange={(e) => setFoodForm({ ...foodForm, name: e.target.value })}
                          required
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                        <input
                          type="text"
                          value={foodForm.description}
                          onChange={(e) => setFoodForm({ ...foodForm, description: e.target.value })}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Calories (per 100g) *</label>
                        <input
                          type="number"
                          value={foodForm.calories}
                          onChange={(e) => setFoodForm({ ...foodForm, calories: e.target.value })}
                          required
                          step="0.1"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Protein (g per 100g) *</label>
                        <input
                          type="number"
                          value={foodForm.protein}
                          onChange={(e) => setFoodForm({ ...foodForm, protein: e.target.value })}
                          required
                          step="0.1"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Carbs (g per 100g) *</label>
                        <input
                          type="number"
                          value={foodForm.carbs}
                          onChange={(e) => setFoodForm({ ...foodForm, carbs: e.target.value })}
                          required
                          step="0.1"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Fat (g per 100g) *</label>
                        <input
                          type="number"
                          value={foodForm.fat}
                          onChange={(e) => setFoodForm({ ...foodForm, fat: e.target.value })}
                          required
                          step="0.1"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Fiber (g per 100g)</label>
                        <input
                          type="number"
                          value={foodForm.fiber}
                          onChange={(e) => setFoodForm({ ...foodForm, fiber: e.target.value })}
                          step="0.1"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Sugar (g per 100g)</label>
                        <input
                          type="number"
                          value={foodForm.sugar}
                          onChange={(e) => setFoodForm({ ...foodForm, sugar: e.target.value })}
                          step="0.1"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Sodium (mg per 100g)</label>
                        <input
                          type="number"
                          value={foodForm.sodium}
                          onChange={(e) => setFoodForm({ ...foodForm, sodium: e.target.value })}
                          step="0.1"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                        />
                      </div>
                      <div className="md:col-span-2 flex gap-4">
                        <button
                          type="submit"
                          className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors"
                        >
                          {editingFood ? 'Update' : 'Add'} Food
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setShowFoodForm(false);
                            setEditingFood(null);
                          }}
                          className="bg-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-400 transition-colors"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  </div>
                )}

                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Name
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Calories
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Protein
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Carbs
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Fat
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {foods.map((food) => (
                        <tr key={food._id}>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm font-medium text-gray-900">{food.name}</div>
                            {food.description && (
                              <div className="text-sm text-gray-500">{food.description}</div>
                            )}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{food.calories}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{food.protein}g</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{food.carbs}g</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{food.fat}g</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                            <button
                              onClick={() => handleEditFood(food)}
                              className="text-primary-600 hover:text-primary-900"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDeleteFood(food._id)}
                              className="text-red-600 hover:text-red-900"
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'logs' && (
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Food Logs (Read Only)</h2>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          User
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Food
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Quantity
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Calories
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Date
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {foodLogs.map((log) => (
                        <tr key={log._id}>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm font-medium text-gray-900">
                              {log.user?.name || 'Unknown'}
                            </div>
                            <div className="text-sm text-gray-500">{log.user?.email || ''}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{log.foodName}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {log.quantity} {log.unit}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {Math.round(log.calories)} cal
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {new Date(log.date).toLocaleString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;

