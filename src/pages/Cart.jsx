import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Trash2, CreditCard, Banknote, Check } from 'lucide-react';
import { placeOrder, createPayment } from '../services/api';

function Cart({ user, cart, setCart }) {
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [pickupSlot, setPickupSlot] = useState('');
  const [loading, setLoading] = useState(false);

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const removeItem = (itemId) => {
    setCart(cart.filter(item => item.item_id !== itemId));
  };

  const updateQuantity = (itemId, newQuantity) => {
    if (newQuantity === 0) {
      removeItem(itemId);
    } else {
      setCart(cart.map(item =>
        item.item_id === itemId ? { ...item, quantity: newQuantity } : item
      ));
    }
  };

  const generatePickupSlots = () => {
    const slots = [];
    const now = new Date();
    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();

    // Generate slots starting from 30 minutes from now
    for (let i = 0; i < 8; i++) {
      const slotTime = new Date(now.getTime() + (30 + i * 15) * 60000);
      const hours = slotTime.getHours();
      const minutes = slotTime.getMinutes();
      const timeString = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
      slots.push(timeString);
    }
    return slots;
  };

  const handleCheckout = async () => {
    if (!pickupSlot) {
      alert('Please select a pickup time slot!');
      return;
    }

    if (cart.length === 0) {
      alert('Your cart is empty!');
      return;
    }

    setLoading(true);

    try {
      // Create order
      const orderData = {
        user_id: user.user_id,
        pickup_slot: pickupSlot,
        items: cart.map(item => ({
          item_id: item.item_id,
          quantity: item.quantity
        }))
      };

      const orderResponse = await placeOrder(orderData);
      const orderId = orderResponse.order_id;

      // Create payment
      const paymentData = {
        order_id: orderId,
        user_id: user.user_id,
        amount: getCartTotal(),
        method: paymentMethod
      };

      await createPayment(paymentData);

      // Clear cart
      setCart([]);
      localStorage.removeItem('cart');

      // Show success message
      alert(`Order placed successfully! Order ID: ${orderId}`);

      // Small delay before redirect to ensure order is saved
      setTimeout(() => {
        navigate('/my-orders');
      }, 500);
    } catch (error) {
      console.error('Checkout error:', error);
      alert('Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-campus-cream pb-8">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-gray-600 hover:text-campus-green mb-4 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back</span>
          </button>

          <h1 className="text-3xl md:text-4xl font-bold text-campus-brown font-poppins">
            Your Cart
          </h1>
          <p className="text-gray-600 mt-2">
            Review your items and complete the checkout
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {cart.length === 0 ? (
          <div className="card text-center py-20">
            <div className="mb-6">
              <div className="inline-block p-6 bg-gray-100 rounded-full">
                <span className="text-6xl">🛒</span>
              </div>
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Your cart is empty</h3>
            <p className="text-gray-600 mb-6">Add some delicious items to get started!</p>
            <button
              onClick={() => navigate('/dashboard')}
              className="btn-primary"
            >
              Browse Outlets
            </button>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              <h2 className="text-2xl font-bold text-gray-800 font-poppins mb-4">
                Order Items ({cart.length})
              </h2>

              {cart.map((item) => (
                <div key={item.item_id} className="card flex items-center gap-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-800">{item.name}</h3>
                    <p className="text-sm text-gray-500">{item.category}</p>
                    <p className="text-lg font-semibold text-campus-green mt-2">
                      ₹{item.price} × {item.quantity} = ₹{(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => updateQuantity(item.item_id, item.quantity - 1)}
                      className="w-8 h-8 rounded-md bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
                    >
                      -
                    </button>
                    <span className="w-8 text-center font-semibold">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.item_id, item.quantity + 1)}
                      className="w-8 h-8 rounded-md bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
                    >
                      +
                    </button>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => removeItem(item.item_id)}
                    className="text-red-600 hover:text-red-700 p-2 rounded-lg hover:bg-red-50 transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>

            {/* Checkout Section */}
            <div className="lg:col-span-1">
              <div className="card sticky top-24 space-y-6">
                <h2 className="text-2xl font-bold text-gray-800 font-poppins">
                  Checkout
                </h2>

                {/* Pickup Slot Selection */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Select Pickup Time
                  </label>
                  <select
                    value={pickupSlot}
                    onChange={(e) => setPickupSlot(e.target.value)}
                    className="input-field"
                    required
                  >
                    <option value="">Choose a time slot</option>
                    {generatePickupSlots().map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Payment Method Selection */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Payment Method
                  </label>
                  <div className="space-y-3">
                    <label className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all ${paymentMethod === 'UPI' ? 'border-campus-green bg-green-50' : 'border-gray-200 hover:border-gray-300'}`}>
                      <input
                        type="radio"
                        name="payment"
                        value="UPI"
                        checked={paymentMethod === 'UPI'}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="mr-3"
                      />
                      <CreditCard className="w-5 h-5 text-campus-green mr-2" />
                      <span className="font-medium">UPI Payment</span>
                      {paymentMethod === 'UPI' && (
                        <Check className="w-5 h-5 text-campus-green ml-auto" />
                      )}
                    </label>

                    <label className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all ${paymentMethod === 'Cash' ? 'border-campus-green bg-green-50' : 'border-gray-200 hover:border-gray-300'}`}>
                      <input
                        type="radio"
                        name="payment"
                        value="Cash"
                        checked={paymentMethod === 'Cash'}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="mr-3"
                      />
                      <Banknote className="w-5 h-5 text-campus-green mr-2" />
                      <span className="font-medium">Cash on Pickup</span>
                      {paymentMethod === 'Cash' && (
                        <Check className="w-5 h-5 text-campus-green ml-auto" />
                      )}
                    </label>
                  </div>
                </div>

                {/* Order Summary */}
                <div className="border-t border-gray-200 pt-4 space-y-2">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>₹{getCartTotal().toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Service Fee</span>
                    <span>₹0.00</span>
                  </div>
                  <div className="flex justify-between text-xl font-bold text-gray-800 pt-2 border-t border-gray-200">
                    <span>Total</span>
                    <span className="text-campus-green">₹{getCartTotal().toFixed(2)}</span>
                  </div>
                </div>

                {/* Place Order Button */}
                <button
                  onClick={handleCheckout}
                  disabled={loading || !pickupSlot}
                  className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <div className="spinner w-5 h-5 border-2 mr-2"></div>
                      Processing...
                    </>
                  ) : (
                    'Place Order'
                  )}
                </button>

                <p className="text-xs text-gray-500 text-center">
                  By placing this order, you agree to our terms and conditions
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Cart;
