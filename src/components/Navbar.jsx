import { Link, useNavigate } from 'react-router-dom';
import { Home, ShoppingBag, User, LogOut, ShoppingCart, Coffee } from 'lucide-react';

function Navbar({ user, setUser, cartCount = 0 }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear localStorage
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    
    // Clear user state
    setUser(null);
    
    // Redirect to login
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/dashboard" className="flex items-center gap-2 group">
            <div className="bg-campus-green p-2 rounded-lg group-hover:bg-campus-lightGreen transition-colors">
              <Coffee className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-campus-brown font-poppins hidden sm:block">
              Campus Dining
            </span>
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center gap-6">
            <Link
              to="/dashboard"
              className="flex items-center gap-2 text-gray-700 hover:text-campus-green transition-colors group"
            >
              <Home className="w-5 h-5" />
              <span className="hidden sm:block font-medium">Home</span>
            </Link>

            <Link
              to="/my-orders"
              className="flex items-center gap-2 text-gray-700 hover:text-campus-green transition-colors group"
            >
              <ShoppingBag className="w-5 h-5" />
              <span className="hidden sm:block font-medium">My Orders</span>
            </Link>

            <Link
              to="/cart"
              className="flex items-center gap-2 text-gray-700 hover:text-campus-green transition-colors relative group"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
              <span className="hidden sm:block font-medium">Cart</span>
            </Link>

            <Link
              to="/profile"
              className="flex items-center gap-2 text-gray-700 hover:text-campus-green transition-colors group"
            >
              <User className="w-5 h-5" />
              <span className="hidden md:block font-medium">{user?.name?.split(' ')[0]}</span>
            </Link>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-red-600 hover:text-red-700 transition-colors group"
            >
              <LogOut className="w-5 h-5" />
              <span className="hidden sm:block font-medium">Logout</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
