import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Coffee, Utensils, Apple, ChevronRight, Sparkles } from 'lucide-react';
import { getOutlets } from '../services/api';

function Dashboard({ user }) {
  const navigate = useNavigate();
  const [outlets, setOutlets] = useState([]);
  const [loading, setLoading] = useState(true);

  // Outlet icons mapping
  const outletIcons = {
    'Nescafe': Coffee,
    'Student Canteen': Utensils,
    'Safal': Apple
  };

  // Outlet colors
  const outletColors = {
    'Nescafe': 'from-amber-500 to-amber-600',
    'Student Canteen': 'from-green-500 to-green-600',
    'Safal': 'from-red-400 to-pink-500'
  };

  useEffect(() => {
    fetchOutlets();
  }, []);

  const fetchOutlets = async () => {
    try {
      const data = await getOutlets();
      setOutlets(data);
    } catch (error) {
      console.error('Error fetching outlets:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleOutletClick = (outletId) => {
    navigate(`/menu/${outletId}`);
  };

  return (
    <div className="min-h-screen bg-campus-cream">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-campus-green to-campus-lightGreen text-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-6 h-6" />
            <span className="text-sm font-medium uppercase tracking-wider">Welcome Back</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold font-poppins mb-4">
            Hey, {user?.name?.split(' ')[0]}! 👋
          </h1>
          <p className="text-lg md:text-xl text-green-50 max-w-2xl">
            Pre-order your favorite meals and skip the queue. Choose from our campus outlets below.
          </p>
        </div>
      </div>

      {/* Outlets Section */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-campus-brown font-poppins mb-2">
            Campus Outlets
          </h2>
          <p className="text-gray-600">
            Select an outlet to browse the menu and place your order
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="spinner"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {outlets.map((outlet) => {
              const Icon = outletIcons[outlet.name] || Coffee;
              const gradientColor = outletColors[outlet.name] || 'from-gray-500 to-gray-600';

              return (
                <div
                  key={outlet.outlet_id}
                  onClick={() => handleOutletClick(outlet.outlet_id)}
                  className="card cursor-pointer group hover:scale-105 transition-transform duration-300"
                >
                  {/* Gradient Header */}
                  <div className={`bg-gradient-to-r ${gradientColor} -m-6 mb-4 p-6 rounded-t-xl`}>
                    <div className="flex items-center justify-between text-white">
                      <Icon className="w-12 h-12" />
                      <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>

                  {/* Outlet Info */}
                  <div>
                    <h3 className="text-2xl font-bold text-gray-800 font-poppins mb-2">
                      {outlet.name}
                    </h3>
                    <p className="text-gray-600 mb-4">
                      {outlet.name === 'Nescafe' && '☕ Premium coffee & beverages'}
                      {outlet.name === 'Student Canteen' && '🍛 Delicious meals & combos'}
                      {outlet.name === 'Safal' && '🍓 Fresh snacks & treats'}
                    </p>

                    {/* Quick Stats */}
                    <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                      <span className="text-sm text-gray-500">
                        {outlet.name === 'Nescafe' && '5 items available'}
                        {outlet.name === 'Student Canteen' && '5 items available'}
                        {outlet.name === 'Safal' && '5 items available'}
                      </span>
                      <span className="text-campus-green font-semibold group-hover:underline">
                        View Menu →
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
            <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">⚡</span>
            </div>
            <h4 className="text-lg font-semibold text-gray-800 mb-2">Fast Ordering</h4>
            <p className="text-gray-600 text-sm">
              Pre-order your meals and skip the queue. Pick up when ready!
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
            <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">🥗</span>
            </div>
            <h4 className="text-lg font-semibold text-gray-800 mb-2">Nutritional Info</h4>
            <p className="text-gray-600 text-sm">
              View calories, protein, and sugar content for every menu item.
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
            <div className="bg-purple-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">💳</span>
            </div>
            <h4 className="text-lg font-semibold text-gray-800 mb-2">Easy Payments</h4>
            <p className="text-gray-600 text-sm">
              Pay via UPI or Cash. Track all your orders in one place.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
