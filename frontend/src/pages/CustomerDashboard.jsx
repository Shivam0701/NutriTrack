import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';

const CustomerDashboard = () => {
  const [dailyStats, setDailyStats] = useState(null);
  const [foodLogs, setFoodLogs] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [loading, setLoading] = useState(true);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, [selectedDate]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [statsRes, logsRes] = await Promise.all([
        api.get(`/food-logs/stats?date=${selectedDate}`),
        api.get(`/food-logs?date=${selectedDate}`)
      ]);
      setDailyStats(statsRes.data);
      setFoodLogs(logsRes.data);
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

  const chartData = dailyStats
    ? [
        { name: 'Protein', value: Math.round(dailyStats.protein) },
        { name: 'Carbs', value: Math.round(dailyStats.carbs) },
        { name: 'Fat', value: Math.round(dailyStats.fat) }
      ]
    : [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-primary-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="text-2xl font-bold text-primary-600">NutriTrack</div>
            <div className="flex items-center space-x-4">
              <Link
                to="/customer/search"
                className="text-gray-700 hover:text-primary-600 px-4 py-2 rounded-lg transition-colors"
              >
                Search Food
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Select Date
          </label>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
          />
        </div>

        {loading ? (
          <div className="text-center py-12 text-gray-500">Loading...</div>
        ) : (
          <>
            <div className="grid md:grid-cols-4 gap-6 mb-8">
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <div className="text-sm text-gray-600 mb-2">Total Calories</div>
                <div className="text-3xl font-bold text-primary-600">
                  {dailyStats?.calories || 0}
                </div>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <div className="text-sm text-gray-600 mb-2">Protein</div>
                <div className="text-3xl font-bold text-blue-600">
                  {dailyStats?.protein?.toFixed(1) || 0}g
                </div>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <div className="text-sm text-gray-600 mb-2">Carbs</div>
                <div className="text-3xl font-bold text-orange-600">
                  {dailyStats?.carbs?.toFixed(1) || 0}g
                </div>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <div className="text-sm text-gray-600 mb-2">Fat</div>
                <div className="text-3xl font-bold text-yellow-600">
                  {dailyStats?.fat?.toFixed(1) || 0}g
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              {macroData.length > 0 && (
                <div className="bg-white p-6 rounded-xl shadow-lg">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Macros Distribution</h3>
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
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              )}

              {chartData.length > 0 && (
                <div className="bg-white p-6 rounded-xl shadow-lg">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Macros Bar Chart</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="value" fill="#22c55e">
                        {chartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={macroData[index]?.color || '#22c55e'} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              )}
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Food Logs</h2>
                <Link
                  to="/customer/search"
                  className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors"
                >
                  Add Food
                </Link>
              </div>

              {foodLogs.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  No food logs for this date. <Link to="/customer/search" className="text-primary-600 hover:underline">Add some food!</Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {foodLogs.map((log) => (
                    <div
                      key={log._id}
                      className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900 text-lg">{log.foodName}</h3>
                          <p className="text-sm text-gray-600 mt-1">
                            {log.quantity} {log.unit} • {new Date(log.date).toLocaleTimeString()}
                          </p>
                          <div className="flex gap-4 mt-3 text-sm">
                            <span className="text-primary-600 font-semibold">
                              {Math.round(log.calories)} cal
                            </span>
                            <span className="text-blue-600">P: {log.protein.toFixed(1)}g</span>
                            <span className="text-orange-600">C: {log.carbs.toFixed(1)}g</span>
                            <span className="text-yellow-600">F: {log.fat.toFixed(1)}g</span>
                          </div>
                        </div>
                        <button
                          onClick={() => handleDeleteLog(log._id)}
                          className="ml-4 text-red-600 hover:text-red-700 font-semibold"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CustomerDashboard;

