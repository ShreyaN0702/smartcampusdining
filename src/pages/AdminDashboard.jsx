import { useState, useEffect } from 'react';
import { TrendingUp, DollarSign, Package, Plus, Edit, Trash2 } from 'lucide-react';
import { getOutlets, getOutletRevenue, addMenuItem, deleteMenuItem } from '../services/api';

function AdminDashboard() {
  const [outlets, setOutlets] = useState([]);
  const [selectedOutlet, setSelectedOutlet] = useState(null);
  const [revenueData, setRevenueData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddItem, setShowAddItem] = useState(false);
  const [newItem, setNewItem] = useState({
    name: '',
    price: '',
    dietary_classification: 'Veg',
    category: '',
    calories: '',
    protein: '',
    sugar: '',
    outlet_id: ''
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const outletsData = await getOutlets();
      setOutlets(outletsData);

      // Fetch revenue for all outlets
      const revenuePromises = outletsData.map(outlet => 
        getOutletRevenue(outlet.name).then(rev => ({
          outlet: outlet.name,
          revenue: rev.total_revenue || 0
        }))
      );
      const revenues = await Promise.all(revenuePromises);
      setRevenueData(revenues);
    } catch (error) {
      console.error('Error fetching admin data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddItem = async (e) => {
    e.preventDefault();
    try {
      await addMenuItem(newItem);
      alert('Menu item added successfully!');
      setShowAddItem(false);
      setNewItem({
        name: '',
        price: '',
        dietary_classification: 'Veg',
        category: '',
        calories: '',
        protein: '',
        sugar: '',
        outlet_id: ''
      });
      fetchData();
    } catch (error) {
      alert('Failed to add menu item');
    }
  };

  return (
    <div className="min-h-screen bg-campus-cream pb-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-campus-brown to-campus-latte text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 className="text-4xl font-bold font-poppins mb-2">Admin Dashboard</h1>
          <p className="text-lg">Manage outlets, menu items, and view analytics</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="spinner"></div>
          </div>
        ) : (
          <>
            {/* Revenue Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {revenueData.map((data, index) => (
                <div key={index} className="card bg-gradient-to-br from-green-50 to-green-100">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-800">{data.outlet}</h3>
                    <TrendingUp className="w-6 h-6 text-green-600" />
                  </div>
                  <p className="text-3xl font-bold text-campus-green">
                    ₹{data.revenue.toFixed(2)}
                  </p>
                  <p className="text-sm text-gray-600 mt-1">Total Revenue</p>
                </div>
              ))}
            </div>

            {/* Total Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="card bg-gradient-to-br from-blue-50 to-blue-100">
                <div className="flex items-center gap-4">
                  <div className="bg-blue-500 p-4 rounded-lg">
                    <DollarSign className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-blue-700 font-medium">Total Revenue</p>
                    <p className="text-3xl font-bold text-blue-800">
                      ₹{revenueData.reduce((sum, d) => sum + d.revenue, 0).toFixed(2)}
                    </p>
                  </div>
                </div>
              </div>

              <div className="card bg-gradient-to-br from-purple-50 to-purple-100">
                <div className="flex items-center gap-4">
                  <div className="bg-purple-500 p-4 rounded-lg">
                    <Package className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-purple-700 font-medium">Active Outlets</p>
                    <p className="text-3xl font-bold text-purple-800">{outlets.length}</p>
                  </div>
                </div>
              </div>

              <div className="card bg-gradient-to-br from-orange-50 to-orange-100">
                <div className="flex items-center gap-4">
                  <div className="bg-orange-500 p-4 rounded-lg">
                    <TrendingUp className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-orange-700 font-medium">Avg Order Value</p>
                    <p className="text-3xl font-bold text-orange-800">₹250</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Menu Management */}
            <div className="card">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-800 font-poppins">
                  Menu Management
                </h2>
                <button
                  onClick={() => setShowAddItem(!showAddItem)}
                  className="btn-primary flex items-center gap-2"
                >
                  <Plus className="w-5 h-5" />
                  Add Menu Item
                </button>
              </div>

              {/* Add Item Form */}
              {showAddItem && (
                <form onSubmit={handleAddItem} className="bg-gray-50 p-6 rounded-lg mb-6 space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Item Name
                      </label>
                      <input
                        type="text"
                        required
                        value={newItem.name}
                        onChange={(e) => setNewItem({...newItem, name: e.target.value})}
                        className="input-field"
                        placeholder="e.g., Masala Dosa"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Price (₹)
                      </label>
                      <input
                        type="number"
                        required
                        value={newItem.price}
                        onChange={(e) => setNewItem({...newItem, price: e.target.value})}
                        className="input-field"
                        placeholder="0.00"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Outlet
                      </label>
                      <select
                        required
                        value={newItem.outlet_id}
                        onChange={(e) => setNewItem({...newItem, outlet_id: e.target.value})}
                        className="input-field"
                      >
                        <option value="">Select Outlet</option>
                        {outlets.map(outlet => (
                          <option key={outlet.outlet_id} value={outlet.outlet_id}>
                            {outlet.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Dietary Type
                      </label>
                      <select
                        value={newItem.dietary_classification}
                        onChange={(e) => setNewItem({...newItem, dietary_classification: e.target.value})}
                        className="input-field"
                      >
                        <option value="Veg">Vegetarian</option>
                        <option value="Non-Veg">Non-Vegetarian</option>
                        <option value="Vegan">Vegan</option>
                        <option value="Egg">Egg</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Category
                      </label>
                      <input
                        type="text"
                        required
                        value={newItem.category}
                        onChange={(e) => setNewItem({...newItem, category: e.target.value})}
                        className="input-field"
                        placeholder="e.g., Main Course"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Calories
                      </label>
                      <input
                        type="number"
                        value={newItem.calories}
                        onChange={(e) => setNewItem({...newItem, calories: e.target.value})}
                        className="input-field"
                        placeholder="0"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Protein (g)
                      </label>
                      <input
                        type="number"
                        step="0.1"
                        value={newItem.protein}
                        onChange={(e) => setNewItem({...newItem, protein: e.target.value})}
                        className="input-field"
                        placeholder="0.0"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Sugar (g)
                      </label>
                      <input
                        type="number"
                        step="0.1"
                        value={newItem.sugar}
                        onChange={(e) => setNewItem({...newItem, sugar: e.target.value})}
                        className="input-field"
                        placeholder="0.0"
                      />
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button type="submit" className="btn-primary">
                      Add Item
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowAddItem(false)}
                      className="btn-secondary"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              {/* Outlets List */}
              <div className="space-y-4">
                {outlets.map(outlet => (
                  <div key={outlet.outlet_id} className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">
                      {outlet.name}
                    </h3>
                    <p className="text-sm text-gray-600">
                      Outlet ID: {outlet.outlet_id}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;
