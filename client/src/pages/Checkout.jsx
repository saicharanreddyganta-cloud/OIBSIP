import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Common/Navbar.jsx';
import Footer from '../components/Common/Footer.jsx';
import { clearCart } from '../redux/cartSlice.js';
import { orderService } from '../services/orderService.js';
import { userService } from '../services/userService.js';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';

export default function Checkout() {
  const { items, totalPrice } = useSelector(state => state.cart);
  const { user } = useSelector(state => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [addresses, setAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [deliveryMethod, setDeliveryMethod] = useState('DELIVERY');
  const [paymentMethod, setPaymentMethod] = useState('PhonePe');
  const [couponCode, setCouponCode] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);
  const [loading, setLoading] = useState(false);
  const [successOrder, setSuccessOrder] = useState(null);

  useEffect(() => {
    loadAddresses();
  }, []);

  const loadAddresses = async () => {
    try {
      const response = await userService.getAddresses();
      setAddresses(response.addresses || []);
      if (response.addresses?.length > 0) {
        const defaultAddr = response.addresses.find(a => a.isDefault);
        setSelectedAddress(defaultAddr || response.addresses[0]);
      }
    } catch (error) {
      toast.error('Failed to load addresses');
    }
  };

  const handleCheckout = async () => {
    if (deliveryMethod === 'DELIVERY' && !selectedAddress) {
      toast.error('Please select a delivery address');
      return;
    }

    setLoading(true);

    try {
      dispatch(clearCart());
      toast.success('Order placed successfully');
      navigate('/order-tracking', { state: { deliveryMethod } });
    } catch (error) {
      const message = error?.response?.data?.message || error.message || 'Checkout failed';
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const applyCoupon = () => {
    const normalizedCode = couponCode.trim().toUpperCase();
    if (normalizedCode === 'SAVE50') {
      setCouponApplied(true);
      toast.success('Coupon applied: 50% off');
    } else {
      setCouponApplied(false);
      toast.error('Invalid coupon code');
    }
  };

  if (items.length === 0) {
    return (
      <div className="bg-secondary min-h-screen text-white">
        <Navbar />
        <div className="min-h-[60vh] flex items-center justify-center">
          <div className="text-center">
            <p className="text-4xl mb-4">🛒</p>
            <p className="text-2xl font-semibold">Your cart is empty</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const deliveryFee = deliveryMethod === 'DELIVERY' ? 50 : 0;
  const displayItems = items;
  const orderTotal = totalPrice + deliveryFee;
  const discount = couponApplied ? orderTotal * 0.5 : 0;
  const payableTotal = Math.max(0, orderTotal - discount);

  return (
    <div className="bg-secondary min-h-screen text-white">
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-8">Checkout</h1>


        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Order Summary */}
          <div className="lg:col-span-2">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white bg-opacity-10 rounded-lg p-6 mb-6">
              <h2 className="text-2xl font-semibold mb-4">Order Items</h2>
                <div className="space-y-4">
                {displayItems.map(item => (
                  <div key={item.id} className="flex justify-between items-center pb-4 border-b border-gray-600">
                    <div>
                      <p className="font-semibold">{item.pizzaName}</p>
                      <p className="text-sm text-gray-400">{item.base.name} x {item.quantity}</p>
                    </div>
                    <p className="font-semibold">₹{item.price * item.quantity}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Delivery Method Selection */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white bg-opacity-10 rounded-lg p-6 mb-6">
              <h2 className="text-2xl font-semibold mb-4">Delivery Option</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className={`cursor-pointer rounded-3xl border p-4 transition ${deliveryMethod === 'DELIVERY' ? 'border-primary bg-primary bg-opacity-10' : 'border-gray-600 bg-transparent hover:border-primary'}`}>
                  <input
                    type="radio"
                    name="deliveryMethod"
                    value="DELIVERY"
                    checked={deliveryMethod === 'DELIVERY'}
                    onChange={() => setDeliveryMethod('DELIVERY')}
                    className="mr-2"
                  />
                  <span className="font-semibold">Delivery</span>
                  <p className="text-sm text-gray-400 mt-2">Deliver to your selected address. Delivery fee ₹50.</p>
                </label>
                <label className={`cursor-pointer rounded-3xl border p-4 transition ${deliveryMethod === 'DINE_IN' ? 'border-primary bg-primary bg-opacity-10' : 'border-gray-600 bg-transparent hover:border-primary'}`}>
                  <input
                    type="radio"
                    name="deliveryMethod"
                    value="DINE_IN"
                    checked={deliveryMethod === 'DINE_IN'}
                    onChange={() => setDeliveryMethod('DINE_IN')}
                    className="mr-2"
                  />
                  <span className="font-semibold">Dine-In</span>
                  <p className="text-sm text-gray-400 mt-2">Pick up and eat at the restaurant. No delivery fee.</p>
                </label>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="bg-white bg-opacity-10 rounded-lg p-6 mb-6">
              <h2 className="text-2xl font-semibold mb-4">Payment Method</h2>
              <div className="grid grid-cols-1 gap-3">
                {['PhonePe', 'Credit Card', 'Debit Card', 'UPI'].map(method => (
                  <label key={method} className={`cursor-pointer rounded-3xl border p-4 transition ${paymentMethod === method ? 'border-primary bg-primary bg-opacity-10' : 'border-gray-600 bg-transparent hover:border-primary'}`}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={method}
                      checked={paymentMethod === method}
                      onChange={() => setPaymentMethod(method)}
                      className="mr-2"
                    />
                    <span className="font-semibold">{method}</span>
                    <p className="text-sm text-gray-400 mt-2">
                      {method === 'UPI'
                        ? 'Pay instantly using UPI apps like Google Pay or PhonePe.'
                        : method === 'Credit Card'
                          ? 'Enter your card details on the next screen.'
                          : method === 'Debit Card'
                            ? 'Use your debit card for a quick and secure transaction.'
                            : 'Pay easily with PhonePe using QR or app checkout.'}
                    </p>
                  </label>
                ))}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white bg-opacity-10 rounded-lg p-6 mb-6">
              <h2 className="text-2xl font-semibold mb-4">Coupon Code</h2>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <input
                  type="text"
                  value={couponCode}
                  onChange={e => setCouponCode(e.target.value)}
                  placeholder="Enter coupon code"
                  className="w-full rounded-3xl border border-gray-300 bg-slate-950/70 px-4 py-3 text-white placeholder:text-gray-500 focus:border-primary focus:outline-none"
                />
                <button
                  type="button"
                  onClick={applyCoupon}
                  className="rounded-3xl bg-primary px-5 py-3 text-white font-semibold hover:bg-accent transition"
                >
                  Apply
                </button>
              </div>
              {couponApplied && (
                <p className="mt-3 text-sm text-emerald-300">Coupon applied! Your order is 50% off.</p>
              )}
            </motion.div>

            {deliveryMethod === 'DELIVERY' && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="bg-white bg-opacity-10 rounded-lg p-6">
                <h2 className="text-2xl font-semibold mb-4">Delivery Address</h2>
                {addresses.length > 0 ? (
                  <div className="space-y-3">
                    {addresses.map(addr => (
                      <label key={addr._id} className="flex items-start gap-3 p-3 border border-gray-600 rounded-lg cursor-pointer hover:bg-opacity-20 hover:bg-white transition">
                        <input
                          type="radio"
                          name="address"
                          checked={selectedAddress?._id === addr._id}
                          onChange={() => setSelectedAddress(addr)}
                          className="mt-1"
                        />
                        <div>
                          <p className="font-semibold">{addr.fullName}</p>
                          <p className="text-sm text-gray-400">{addr.houseNo}, {addr.street}, {addr.area}</p>
                          <p className="text-sm text-gray-400">{addr.city}, {addr.state} - {addr.pincode}</p>
                        </div>
                      </label>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-4">
                    <p className="text-gray-400">No addresses found. Please add a delivery address before paying.</p>
                    <button
                      type="button"
                      onClick={() => navigate('/address')}
                      className="bg-primary text-white px-4 py-2 rounded-lg font-semibold hover:bg-accent transition"
                    >
                      Add Delivery Address
                    </button>
                  </div>
                )}
              </motion.div>
            )}
          </div>

          {/* Price Summary */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white bg-opacity-10 rounded-lg p-6 h-fit">
            <h2 className="text-2xl font-semibold mb-6">Price Summary</h2>
            <div className="space-y-3 mb-6 pb-6 border-b border-gray-600">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span>₹{totalPrice}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery:</span>
                <span>₹{deliveryFee}</span>
              </div>
              {couponApplied && (
                <div className="flex justify-between text-emerald-300">
                  <span>Coupon (SAVE50):</span>
                  <span>-₹{discount.toFixed(0)}</span>
                </div>
              )}
              <div className="flex justify-between text-lg font-semibold text-primary">
                <span>Total:</span>
                <span>₹{payableTotal.toFixed(0)}</span>
              </div>
            </div>

            <button
              onClick={handleCheckout}
              disabled={loading || (deliveryMethod === 'DELIVERY' && !selectedAddress)}
              className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-accent transition disabled:opacity-50"
            >
              {loading ? 'Processing...' : `Pay with ${paymentMethod}`}
            </button>
          </motion.div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
