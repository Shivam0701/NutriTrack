import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-primary-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="text-2xl font-bold text-primary-600">NutriTrack</div>
            <div className="space-x-4">
              <Link
                to="/customer/login"
                className="text-gray-700 hover:text-primary-600 px-4 py-2 rounded-lg transition-colors"
              >
                Customer Login
              </Link>
              <Link
                to="/admin/login"
                className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors"
              >
                Admin Login
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Track Your Nutrition
            <span className="block text-primary-600 mt-2">Easily & Accurately</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Search for food items, log your meals, and monitor your daily nutrition intake
            with our comprehensive tracking system.
          </p>
          <div className="flex justify-center space-x-4">
            <Link
              to="/customer/register"
              className="bg-primary-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-primary-700 transition-all transform hover:scale-105 shadow-lg"
            >
              Get Started
            </Link>
            <Link
              to="/customer/login"
              className="bg-white text-primary-600 px-8 py-3 rounded-lg text-lg font-semibold border-2 border-primary-600 hover:bg-primary-50 transition-all"
            >
              Sign In
            </Link>
          </div>
        </div>

        <div className="mt-20 grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold mb-3 text-gray-900">Food Search</h3>
            <p className="text-gray-600">
              Search from thousands of food items and get detailed nutrition information
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-xl font-semibold mb-3 text-gray-900">Track Nutrition</h3>
            <p className="text-gray-600">
              Monitor your daily intake of calories, proteins, carbs, and fats
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-4">📈</div>
            <h3 className="text-xl font-semibold mb-3 text-gray-900">Visualize Data</h3>
            <p className="text-gray-600">
              View your nutrition trends with interactive charts and graphs
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;

