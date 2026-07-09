import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700 text-white">
      {/* Simple Navbar */}
      <nav className="bg-white bg-opacity-5 backdrop-blur-md border-b border-white border-opacity-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="text-2xl font-bold text-green-400">
              NutriTrack
            </div>
            <div className="space-x-4">
              <Link
                to="/customer/login"
                className="text-white hover:text-green-400 px-4 py-2 rounded-lg transition-colors"
              >
                Customer Login
              </Link>
              <Link
                to="/admin/login"
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
              >
                Admin Login
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-6xl font-bold mb-6">
            <span className="text-white">Track Your Nutrition</span>
            <span className="block text-4xl mt-4 text-green-400">
              Easily & Accurately
            </span>
          </h1>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
            Search for food items, log your meals, and monitor your daily nutrition intake
            with our comprehensive tracking system.
          </p>
          <div className="flex justify-center space-x-4">
            <Link
              to="/customer/register"
              className="bg-green-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-green-700 transition-all"
            >
              Get Started Free
            </Link>
            <Link
              to="/customer/login"
              className="bg-white bg-opacity-10 border-2 border-white border-opacity-20 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-opacity-20 transition-all"
            >
              Sign In
            </Link>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="mt-24 grid md:grid-cols-3 gap-8">
          <div className="bg-white bg-opacity-5 p-8 rounded-2xl border border-white border-opacity-10">
            <div className="text-5xl mb-4">🔍</div>
            <h3 className="text-2xl font-semibold mb-3 text-white">Smart Food Search</h3>
            <p className="text-gray-400">
              Search from thousands of food items and get detailed nutrition information
            </p>
          </div>
          
          <div className="bg-white bg-opacity-5 p-8 rounded-2xl border border-white border-opacity-10">
            <div className="text-5xl mb-4">📊</div>
            <h3 className="text-2xl font-semibold mb-3 text-white">Track Nutrition</h3>
            <p className="text-gray-400">
              Monitor your daily intake of calories, proteins, carbs, and fats
            </p>
          </div>
          
          <div className="bg-white bg-opacity-5 p-8 rounded-2xl border border-white border-opacity-10">
            <div className="text-5xl mb-4">📈</div>
            <h3 className="text-2xl font-semibold mb-3 text-white">Visualize Data</h3>
            <p className="text-gray-400">
              View your nutrition trends with interactive charts and graphs
            </p>
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-24 bg-white bg-opacity-5 p-12 rounded-3xl border border-white border-opacity-10">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold text-green-400 mb-2">10K+</div>
              <div className="text-gray-400">Food Items</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-green-400 mb-2">99.9%</div>
              <div className="text-gray-400">Accuracy</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-green-400 mb-2">24/7</div>
              <div className="text-gray-400">Available</div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center pb-12 text-gray-500">
        <p>© 2024 NutriTrack. All rights reserved.</p>
      </div>
    </div>
  );
};

export default LandingPage;
