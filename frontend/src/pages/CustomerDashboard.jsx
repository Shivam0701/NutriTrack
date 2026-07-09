import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import api from '../services/api';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid, LineChart, Line } from 'recharts';
import MacroSphere3D from '../components/MacroSphere3D';

const CustomerDashboard = () => {
  const [dailyStats, setDailyStats] = useState(null);
  const [weeklyTrends, setWeeklyTrends] = useState([]);
  const [foodLogs, setFoodLogs] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('today');
  const { user, logout } = useAuth();

  useEffect(() => {
    fetchData();
  }, [selectedDate]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [statsRes, logsRes, trendsRes] = await Promise.all([
        api.get(`/food-logs/stats?date=${selectedDate}`),
        api.get(`/food-logs?date=${selectedDate}`),
        api.get('/food-logs/trends?days=7')
      ]);
      setDailyStats(statsRes.data);
      setFoodLogs(logsRes.data);
      setWeeklyTrends(trendsRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteLog = async (logId) => {
    if (!window.confirm('Are you sure you want to delete this food log?')) return;

    try {
      await api.delete(`/food-logs/${logId}`);
      fetchData();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to delete food log');
    }
  };

  const macroData = dailyStats
    ? [
        { name: 'Protein', value: Math.round(dailyStats.protein), color: '#3b82f6' },
        { name: 'Carbs', value: Math.round(dailyStats.carbs), color: '#f97316' },
        { name: 'Fat', value: Math.round(dailyStats.fat), color: '#eab308' }
      ].filter(item => item.value > 0)
    : [];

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
                to="/customer/search"
                className="backdrop-blur-md bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg transition-all border border-white/10"
              >
                🔍 Search Food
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Date Picker */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 backdrop-blur-lg bg-white/5 p-4 rounded-xl border border-white/10"
        >
          <label className="block text-sm font-medium text-white/80 mb-2">
            Select Date
          </label>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="bg-dark-700 text-white px-4 py-2 border border-white/20 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
          />
        </motion.div>

        {/* Tabs */}
        <div className="backdrop-blur-lg bg-white/5 rounded-xl border border-white/10 mb-6 overflow-hidden">
          <div className="flex">
            <button
              onClick={() => setActiveTab('today')}
              className={`flex-1 py-4 px-6 font-semibold transition-all ${
                activeTab === 'today'
                  ? 'bg-primary-600 text-white'
                  : 'text-white/60 hover:bg-white/5'
              }`}
            >
              📅 Today's Stats
            </button>
            <button
              onClick={() => setActiveTab('trends')}
              className={`flex-1 py-4 px-6 font-semibold transition-all ${
                activeTab === 'trends'
                  ? 'bg-primary-600 text-white'
                  : 'text-white/60 hover:bg-white/5'
              }`}
            >
              📈 Weekly Trends
            </button>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12 text-white/50">Loading...</div>
        ) : (
          <>
            {activeTab === 'today' && (
              <>
                {/* Stats Cards */}
                <div className="grid md:grid-cols-4 gap-6 mb-8">
                  {[
                    { label: 'Total Calories', value: dailyStats?.calories || 0, color: 'from-primary-500 to-primary-600', icon: '🔥' },
                    { label: 'Protein', value: `${dailyStats?.protein?.toFixed(1) || 0}g`, color: 'from-blue-500 to-blue-600', icon: '💪' },
                    { label: 'Carbs', value: `${dailyStats?.carbs?.toFixed(1) || 0}g`, color: 'from-orange-500 to-orange-600', icon: '🌾' },
                    { label: 'Fat', value: `${dailyStats?.fat?.toFixed(1) || 0}g`, color: 'from-yellow-500 to-yellow-600', icon: '🧈' }
                  ].map((stat, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      whileHover={{ scale: 1.05, y: -5 }}
                      className="backdrop-blur-lg bg-white/5 p-6 rounded-xl border border-white/10 hover:border-primary-500/50 transition-all"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="text-sm text-white/60">{stat.label}</div>
                        <div className="text-2xl">{stat.icon}</div>
                      </div>
                      <div className={`text-3xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                        {stat.value}
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* 3D Visualization & Charts */}
                <div className="grid md:grid-cols-2 gap-8 mb-8">
                  {/* 3D Macro Spheres */}
                  {macroData.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="backdrop-blur-lg bg-white/5 p-6 rounded-xl border border-white/10"
                    >
                      <h3 className="text-xl font-semibold text-white mb-4">3D Macros Visualization</h3>
                      <div className="h-80">
                        <MacroSphere3D
                          protein={dailyStats?.protein?.toFixed(1) || 0}
                          carbs={dailyStats?.carbs?.toFixed(1) || 0}
                          fat={dailyStats?.fat?.toFixed(1) || 0}
                        />
                      </div>
                    </motion.div>
                  )}

                  {/* Pie Chart */}
                  {macroData.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="backdrop-blur-lg bg-white/5 p-6 rounded-xl border border-white/10"
                    >
                      <h3 className="text-xl font-semibold text-white mb-4">Macros Distribution</h3>
                      <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                          <Pie
                            data={macroData}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                            outerRadius={100}
                            fill="#8884d8"
                            dataKey="value"
                          >
                            {macroData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip contentStyle={{ background: '#1a1a2e', border: 'none', borderRadius: '8px' }} />
                        </PieChart>
                      </ResponsiveContainer>
                    </motion.div>
                  )}
                </div>

                {/* Food Logs */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="backdrop-blur-lg bg-white/5 rounded-xl border border-white/10 p-6"
                >
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-white">Food Logs</h2>
                    <Link
                      to="/customer/search"
                      className="bg-gradient-to-r from-primary-500 to-primary-600 text-white px-6 py-2 rounded-lg hover:from-primary-600 hover:to-primary-700 transition-all"
                    >
                      + Add Food
                    </Link>
                  </div>

                  {foodLogs.length === 0 ? (
                    <div className="text-center py-12 text-white/50">
                      No food logs for this date. <Link to="/customer/search" className="text-primary-400 hover:underline">Add some food!</Link>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {foodLogs.map((log) => (
                        <motion.div
                          key={log._id}
                          whileHover={{ scale: 1.02 }}
                          className="backdrop-blur-md bg-white/5 border border-white/10 rounded-lg p-4 hover:border-primary-500/50 transition-all"
                        >
                          <div className="flex justify-between items-start">
                            <div className="flex-1">
                              <h3 className="font-semibold text-white text-lg">{log.foodName}</h3>
                              <p className="text-sm text-white/60 mt-1">
                                {log.quantity} {log.unit} • {new Date(log.date).toLocaleTimeString()}
                              </p>
                              <div className="flex gap-4 mt-3 text-sm">
                                <span className="text-primary-400 font-semibold">
                                  🔥 {Math.round(log.calories)} cal
                                </span>
                                <span className="text-blue-400">💪 P: {log.protein.toFixed(1)}g</span>
                                <span className="text-orange-400">🌾 C: {log.carbs.toFixed(1)}g</span>
                                <span className="text-yellow-400">🧈 F: {log.fat.toFixed(1)}g</span>
                              </div>
                            </div>
                            <button
                              onClick={() => handleDeleteLog(log._id)}
                              className="ml-4 text-red-400 hover:text-red-300 font-semibold"
                            >
                              🗑️ Delete
                            </button>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </motion.div>
              </>
            )}

            {activeTab === 'trends' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="backdrop-blur-lg bg-white/5 rounded-xl border border-white/10 p-6"
              >
                <h2 className="text-2xl font-bold text-white mb-6">7-Day Nutrition Trends</h2>
                <ResponsiveContainer width="100%" height={400}>
                  <LineChart data={weeklyTrends}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
                    <XAxis dataKey="day" stroke="#fff" />
                    <YAxis stroke="#fff" />
                    <Tooltip contentStyle={{ background: '#1a1a2e', border: 'none', borderRadius: '8px' }} />
                    <Legend />
                    <Line type="monotone" dataKey="calories" stroke="#22c55e" strokeWidth={3} dot={{ fill: '#22c55e' }} />
                    <Line type="monotone" dataKey="protein" stroke="#3b82f6" strokeWidth={2} />
                    <Line type="monotone" dataKey="carbs" stroke="#f97316" strokeWidth={2} />
                    <Line type="monotone" dataKey="fat" stroke="#eab308" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </motion.div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default CustomerDashboard;
