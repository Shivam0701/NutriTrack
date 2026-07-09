import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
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
    name: '', description: '', calories: '', protein: '',
    carbs: '', fat: '', fiber: '', sugar: '', sodium: ''
  });
  const { user, logout } = useAuth();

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
    if (!window.confirm('Delete this food item?')) return;
    try {
      await api.delete(`/admin/foods/${foodId}`);
      fetchFoods();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to delete');
    }
  };

  const handleEditFood = (food) => {
    setEditingFood(food);
    setFoodForm({
      name: food.name || '', description: food.description || '',
      calories: food.calories || '', protein: food.protein || '',
      carbs: food.carbs || '', fat: food.fat || '',
      fiber: food.fiber || '', sugar: food.sugar || '', sodium: food.sodium || ''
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
      setFoodForm({ name: '', description: '', calories: '', protein: '', carbs: '', fat: '', fiber: '', sugar: '', sodium: '' });
      fetchFoods();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to save');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-900 via-dark-800 to-dark-700 text-white">
      <nav className="backdrop-blur-md bg-white/5 border-b border-white/10 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="text-2xl font-bold bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent">
              🔐 NutriTrack Admin
            </div>
            <div className="flex items-center space-x-4">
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="backdrop-blur-lg bg-white/5 rounded-xl border border-white/10 mb-6 overflow-hidden">
          <div className="flex">
            {['stats', 'foods', 'logs'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-4 px-6 font-semibold transition-all ${
                  activeTab === tab
                    ? 'bg-primary-600 text-white'
                    : 'text-white/60 hover:bg-white/5'
                }`}
              >
                {tab === 'stats' && '📊 Statistics'}
                {tab === 'foods' && '🍎 Manage Foods'}
                {tab === 'logs' && '📝 Food Logs'}
              </button>
            ))}
          </div>
        </div>

        {loading && activeTab === 'stats' ? (
          <div className="text-center py-12 text-white/50">Loading...</div>
        ) : (
          <>
            {activeTab === 'stats' && stats && (
              <div className="grid md:grid-cols-4 gap-6">
                {[
                  { label: 'Total Foods', value: stats.totalFoods, color: 'from-primary-500 to-primary-600', icon: '🍎' },
                  { label: 'Total Users', value: stats.totalUsers, color: 'from-blue-500 to-blue-600', icon: '👥' },
                  { label: 'Total Logs', value: stats.totalLogs, color: 'from-orange-500 to-orange-600', icon: '📝' },
                  { label: 'Today Logs', value: stats.todayLogs, color: 'from-green-500 to-green-600', icon: '✅' }
                ].map((stat, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="backdrop-blur-lg bg-white/5 p-6 rounded-xl border border-white/10"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="text-sm text-white/60">{stat.label}</div>
                      <div className="text-3xl">{stat.icon}</div>
                    </div>
                    <div className={`text-4xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                      {stat.value}
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {activeTab === 'foods' && (
              <div className="backdrop-blur-lg bg-white/5 rounded-xl border border-white/10 p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-white">Food Items</h2>
                  <button
                    onClick={() => {
                      setEditingFood(null);
                      setFoodForm({ name: '', description: '', calories: '', protein: '', carbs: '', fat: '', fiber: '', sugar: '', sodium: '' });
                      setShowFoodForm(true);
                    }}
                    className="bg-gradient-to-r from-primary-500 to-primary-600 px-6 py-2 rounded-lg hover:from-primary-600 hover:to-primary-700 transition-all"
                  >
                    + Add Food
                  </button>
                </div>

                {showFoodForm && (
                  <div className="mb-6 p-6 backdrop-blur-md bg-white/10 rounded-lg border border-white/20">
                    <h3 className="text-lg font-semibold mb-4 text-white">
                      {editingFood ? 'Edit Food' : 'Add New Food'}
                    </h3>
                    <form onSubmit={handleSubmitFood} className="grid md:grid-cols-2 gap-4">
                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-white/80 mb-1">Name *</label>
                        <input
                          type="text"
                          value={foodForm.name}
                          onChange={(e) => setFoodForm({ ...foodForm, name: e.target.value })}
                          required
                          className="w-full bg-white/10 border border-white/20 text-white px-4 py-2 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                        />
                      </div>
                      {['calories', 'protein', 'carbs', 'fat', 'fiber', 'sugar', 'sodium'].map((field) => (
                        <div key={field}>
                          <label className="block text-sm font-medium text-white/80 mb-1 capitalize">{field} *</label>
                          <input
                            type="number"
                            value={foodForm[field]}
                            onChange={(e) => setFoodForm({ ...foodForm, [field]: e.target.value })}
                            required={['calories', 'protein', 'carbs', 'fat'].includes(field)}
                            step="0.1"
                            className="w-full bg-white/10 border border-white/20 text-white px-4 py-2 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                          />
                        </div>
                      ))}
                      <div className="md:col-span-2 flex gap-4">
                        <button type="submit" className="bg-gradient-to-r from-primary-500 to-primary-600 px-6 py-2 rounded-lg hover:from-primary-600 hover:to-primary-700 transition-all text-white">
                          {editingFood ? 'Update' : 'Add'} Food
                        </button>
                        <button
                          type="button"
                          onClick={() => { setShowFoodForm(false); setEditingFood(null); }}
                          className="bg-white/10 border border-white/20 px-6 py-2 rounded-lg hover:bg-white/20 transition-all text-white"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  </div>
                )}

                <div className="overflow-x-auto">
                  <table className="min-w-full">
                    <thead className="backdrop-blur-md bg-white/5 border-b border-white/10">
                      <tr>
                        {['Name', 'Calories', 'Protein', 'Carbs', 'Fat', 'Actions'].map((header) => (
                          <th key={header} className="px-6 py-3 text-left text-xs font-medium text-white/60 uppercase tracking-wider">
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10">
                      {foods.map((food) => (
                        <tr key={food._id} className="hover:bg-white/5 transition-colors">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm font-medium text-white">{food.name}</div>
                            {food.description && <div className="text-sm text-white/50">{food.description}</div>}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-white">{food.calories}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-white">{food.protein}g</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-white">{food.carbs}g</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-white">{food.fat}g</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm space-x-2">
                            <button onClick={() => handleEditFood(food)} className="text-primary-400 hover:text-primary-300">Edit</button>
                            <button onClick={() => handleDeleteFood(food._id)} className="text-red-400 hover:text-red-300">Delete</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'logs' && (
              <div className="backdrop-blur-lg bg-white/5 rounded-xl border border-white/10 p-6">
                <h2 className="text-2xl font-bold text-white mb-6">Food Logs (Read Only)</h2>
                <div className="overflow-x-auto">
                  <table className="min-w-full">
                    <thead className="backdrop-blur-md bg-white/5 border-b border-white/10">
                      <tr>
                        {['User', 'Food', 'Quantity', 'Calories', 'Date'].map((header) => (
                          <th key={header} className="px-6 py-3 text-left text-xs font-medium text-white/60 uppercase">
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10">
                      {foodLogs.map((log) => (
                        <tr key={log._id} className="hover:bg-white/5 transition-colors">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm font-medium text-white">{log.user?.name || 'Unknown'}</div>
                            <div className="text-sm text-white/50">{log.user?.email || ''}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-white">{log.foodName}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-white">{log.quantity} {log.unit}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-white">{Math.round(log.calories)} cal</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-white/70">{new Date(log.date).toLocaleString()}</td>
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
