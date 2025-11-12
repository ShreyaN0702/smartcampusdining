import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Plus, Minus, ShoppingCart, Leaf, Flame, Droplet, Weight } from 'lucide-react';
import { getMenuByOutlet, getOutletById } from '../services/api';

function MenuPage({ user, cart, setCart }) {
  const { outletId } = useParams();
  const navigate = useNavigate();
  const [outlet, setOutlet] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [quantities, setQuantities] = useState({});

  useEffect(() => {
    fetchMenuData();
  }, [outletId]);

  const fetchMenuData = async () => {
    try {
      const [outletData, menuData] = await Promise.all([
        getOutletById(outletId),
        getMenuByOutlet(outletId)
      ]);
      setOutlet(outletData);
      setMenuItems(menuData);
      
      // Initialize quantities
      const initialQuantities = {};
      menuData.forEach(item => {
        initialQuantities[item.item_id] = 0;
      });
      setQuantities(initialQuantities);
    } catch (error) {
      console.error('Error fetching menu:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = (itemId, change) => {
    setQuantities(prev => ({
      ...prev,
      [itemId]: Math.max(0, (prev[itemId] || 0) + change)
    }));
  };

  const addToCart = (item) => {
    const quantity = quantities[item.item_id];
    if (quantity === 0) return;

    const existingItemIndex = cart.findIndex(cartItem => cartItem.item_id === item.item_id);
    
    if (existingItemIndex >= 0) {
      // Update quantity of existing item
      const updatedCart = [...cart];
      updatedCart[existingItemIndex].quantity += quantity;
      setCart(updatedCart);
      console.log('Updated cart:', updatedCart);
    } else {
      // Add new item to cart
      const newCart = [...cart, { ...item, quantity, outlet_id: outletId }];
      setCart(newCart);
      console.log('New cart:', newCart);
    }

    // Reset quantity
    setQuantities(prev => ({ ...prev, [item.item_id]: 0 }));
    
    // Show feedback
    alert(`${quantity} x ${item.name} added to cart!`);
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  return (
    <div className="min-h-screen bg-campus-cream pb-24">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <button
            onClick={() => navigate('/dashboard')}
            className="flex items-center gap-2 text-gray-600 hover:text-campus-green mb-4 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back to Outlets</span>
          </button>

          {outlet && (
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-campus-brown font-poppins">
                {outlet.name}
              </h1>
              <p className="text-gray-600 mt-2">
                Browse our delicious menu and add items to your cart
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Menu Items */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="spinner"></div>
          </div>
        ) : menuItems.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">No items available at this outlet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {menuItems.map((item) => (
              <div key={item.item_id} className="card group hover:shadow-2xl">
                {/* Item Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-800 font-poppins mb-1">
                      {item.name}
                    </h3>
                    <span className={`badge ${item.dietary_classification === 'Veg' ? 'badge-veg' : 'badge-non-veg'}`}>
                      <Leaf className="w-3 h-3 inline mr-1" />
                      {item.dietary_classification}
                    </span>
                  </div>
                  {!item.availability && (
                    <span className="bg-red-100 text-red-600 text-xs px-2 py-1 rounded-full font-semibold">
                      Unavailable
                    </span>
                  )}
                </div>

                {/* Category */}
                <p className="text-sm text-gray-500 mb-3">{item.category}</p>

                {/* Nutritional Info */}
                <div className="grid grid-cols-3 gap-2 mb-4 pb-4 border-b border-gray-200">
                  <div className="flex items-center gap-1 text-xs">
                    <Flame className="w-4 h-4 text-orange-500" />
                    <div>
                      <p className="font-semibold text-gray-700">{item.calories}</p>
                      <p className="text-gray-500">cal</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-xs">
                    <Weight className="w-4 h-4 text-green-600" />
                    <div>
                      <p className="font-semibold text-gray-700">{item.protein}g</p>
                      <p className="text-gray-500">protein</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-xs">
                    <Droplet className="w-4 h-4 text-blue-500" />
                    <div>
                      <p className="font-semibold text-gray-700">{item.sugar}g</p>
                      <p className="text-gray-500">sugar</p>
                    </div>
                  </div>
                </div>

                {/* Price and Actions */}
                <div className="flex items-center justify-between">
                  <div className="text-2xl font-bold text-campus-green">
                    ₹{item.price}
                  </div>

                  {item.availability ? (
                    <div className="flex items-center gap-3">
                      {quantities[item.item_id] > 0 ? (
                        <>
                          <div className="flex items-center gap-2 bg-gray-100 rounded-lg px-2 py-1">
                            <button
                              onClick={() => updateQuantity(item.item_id, -1)}
                              className="w-7 h-7 rounded-md bg-white shadow-sm hover:bg-red-50 flex items-center justify-center transition-colors"
                            >
                              <Minus className="w-4 h-4 text-red-600" />
                            </button>
                            <span className="w-8 text-center font-semibold">
                              {quantities[item.item_id]}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.item_id, 1)}
                              className="w-7 h-7 rounded-md bg-white shadow-sm hover:bg-green-50 flex items-center justify-center transition-colors"
                            >
                              <Plus className="w-4 h-4 text-green-600" />
                            </button>
                          </div>
                          <button
                            onClick={() => addToCart(item)}
                            className="bg-campus-green text-white px-4 py-2 rounded-lg hover:bg-campus-lightGreen transition-colors font-medium shadow-md"
                          >
                            Add
                          </button>
                        </>
                      ) : (
                        <button
                          onClick={() => updateQuantity(item.item_id, 1)}
                          className="bg-campus-green text-white px-4 py-2 rounded-lg hover:bg-campus-lightGreen transition-colors font-medium shadow-md flex items-center gap-2"
                        >
                          <Plus className="w-4 h-4" />
                          Add
                        </button>
                      )}
                    </div>
                  ) : (
                    <span className="text-gray-400 text-sm">Out of stock</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Floating Cart Button */}
      {cart.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg p-4 z-40">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">
                {cart.reduce((sum, item) => sum + item.quantity, 0)} items
              </p>
              <p className="text-xl font-bold text-campus-green">
                ₹{getCartTotal().toFixed(2)}
              </p>
            </div>
            <button
              onClick={() => navigate('/cart')}
              className="btn-primary flex items-center gap-2"
            >
              <ShoppingCart className="w-5 h-5" />
              View Cart
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default MenuPage;
