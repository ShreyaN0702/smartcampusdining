import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { RefreshCw, Clock, CheckCircle, XCircle, Package } from 'lucide-react';
import { getOrdersByUser } from '../services/api';

function MyOrders({ user }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if (user && user.user_id) {
      setLoading(true);
      fetchOrders();
    } else {
      setLoading(false);
    }
  }, [user, location.pathname]);

  const fetchOrders = async () => {
    if (!user || !user.user_id) {
      console.error('No user logged in');
      setLoading(false);
      return;
    }
    
    try {
      const data = await getOrdersByUser(user.user_id);
      setOrders(data || []);
    } catch (error) {
      console.error('Error fetching orders:', error);
      setOrders([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleRefresh = () => {
    setRefreshing(true);
    fetchOrders();
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Waiting':
        return <Clock className="w-5 h-5 text-yellow-600" />;
      case 'Ready':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'Cancelled':
        return <XCircle className="w-5 h-5 text-red-600" />;
      default:
        return <Package className="w-5 h-5 text-gray-600" />;
    }
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'Waiting':
        return 'badge-waiting';
      case 'Ready':
        return 'badge-ready';
      case 'Cancelled':
        return 'badge-cancelled';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  const formatTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="min-h-screen bg-campus-cream pb-8">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-campus-brown font-poppins">
                My Orders
              </h1>
              <p className="text-gray-600 mt-2">
                Track your order history and current orders
              </p>
            </div>
            <button
              onClick={handleRefresh}
              disabled={refreshing}
              className="btn-secondary flex items-center gap-2 disabled:opacity-50"
            >
              <RefreshCw className={`w-5 h-5 ${refreshing ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">Refresh</span>
            </button>
          </div>
        </div>
      </div>

      {/* Orders List */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="spinner"></div>
          </div>
        ) : orders.length === 0 ? (
          <div className="card text-center py-20">
            <div className="mb-6">
              <div className="inline-block p-6 bg-gray-100 rounded-full">
                <Package className="w-16 h-16 text-gray-400" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">No orders yet</h3>
            <p className="text-gray-600 mb-6">Start ordering from your favorite campus outlets!</p>
            <button
              onClick={() => window.location.href = '/dashboard'}
              className="btn-primary"
            >
              Browse Outlets
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div key={order.order_id} className="card hover:shadow-xl transition-shadow">
                {/* Order Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 pb-4 border-b border-gray-200">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-bold text-gray-800">
                        Order #{order.order_id}
                      </h3>
                      <span className={`badge ${getStatusBadgeClass(order.status)} flex items-center gap-1`}>
                        {getStatusIcon(order.status)}
                        {order.status}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500">
                      {formatDate(order.order_time)} at {formatTime(order.order_time)}
                    </p>
                  </div>
                  <div className="mt-4 md:mt-0 text-left md:text-right">
                    <p className="text-2xl font-bold text-campus-green">
                      ₹{(Number(order.total_amount) || 0).toFixed(2)}
                    </p>
                    <p className="text-sm text-gray-600">
                      {order.payment_method} • {order.payment_status || 'Pending'}
                    </p>
                  </div>
                </div>

                {/* Order Details */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-gray-700 mb-2 flex items-center gap-2">
                      <Package className="w-4 h-4" />
                      Items Ordered
                    </h4>
                    <div className="space-y-2">
                      {order.items?.map((item, index) => (
                        <div key={index} className="flex justify-between text-sm">
                          <span className="text-gray-600">
                            {item.quantity}x {item.name}
                          </span>
                          <span className="font-medium text-gray-800">
                            ₹{((Number(item.price) || 0) * (Number(item.quantity) || 0)).toFixed(2)}
                          </span>
                        </div>
                      )) || (
                        <p className="text-sm text-gray-500">No item details available</p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <h4 className="font-semibold text-gray-700 mb-1 flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        Pickup Time
                      </h4>
                      <p className="text-gray-600">
                        {order.pickup_slot || 'Not specified'}
                      </p>
                    </div>
                    {order.outlet_name && (
                      <div>
                        <h4 className="font-semibold text-gray-700 mb-1">Outlet</h4>
                        <p className="text-gray-600">{order.outlet_name}</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Order Actions */}
                {order.status === 'Ready' && (
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center gap-3">
                      <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                      <div>
                        <p className="font-semibold text-green-800">Your order is ready!</p>
                        <p className="text-sm text-green-700">Please proceed to collect your order from {order.outlet_name || 'the outlet'}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Summary Stats */}
        {orders.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <div className="card bg-gradient-to-br from-green-50 to-green-100 border-green-200">
              <div className="flex items-center gap-3">
                <div className="bg-green-500 p-3 rounded-lg">
                  <CheckCircle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-green-700 font-medium">Completed Orders</p>
                  <p className="text-2xl font-bold text-green-800">
                    {orders.filter(o => o.status === 'Ready').length}
                  </p>
                </div>
              </div>
            </div>

            <div className="card bg-gradient-to-br from-yellow-50 to-yellow-100 border-yellow-200">
              <div className="flex items-center gap-3">
                <div className="bg-yellow-500 p-3 rounded-lg">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-yellow-700 font-medium">Pending Orders</p>
                  <p className="text-2xl font-bold text-yellow-800">
                    {orders.filter(o => o.status === 'Waiting').length}
                  </p>
                </div>
              </div>
            </div>

            <div className="card bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
              <div className="flex items-center gap-3">
                <div className="bg-blue-500 p-3 rounded-lg">
                  <Package className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-blue-700 font-medium">Total Spent</p>
                  <p className="text-2xl font-bold text-blue-800">
                    ₹{orders.reduce((sum, o) => sum + (Number(o.total_amount) || 0), 0).toFixed(2)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default MyOrders;
