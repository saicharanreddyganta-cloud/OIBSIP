import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { removeFromCart, updateQuantity } from '../../redux/cartSlice.js';
import { motion } from 'framer-motion';
import { FaTrash } from 'react-icons/fa';
import toast from 'react-hot-toast';

export default function Cart() {
  const { items, totalPrice } = useSelector(state => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleRemove = (id) => {
    dispatch(removeFromCart(id));
    toast.success('Item removed from cart');
  };

  const handleProceedToCheckout = () => {
    if (items.length === 0) {
      toast.error('Your cart is empty');
      return;
    }
    navigate('/checkout');
  };

  const handleQuantityChange = (id, newQuantity) => {
    if (newQuantity > 0) {
      dispatch(updateQuantity({ id, quantity: newQuantity }));
    }
  };

  if (items.length === 0) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen bg-secondary flex items-center justify-center">
        <div className="text-center">
          <p className="text-4xl mb-4">🛒</p>
          <p className="text-white text-2xl font-semibold">Your cart is empty</p>
          <a href="/menu" className="mt-4 inline-block bg-primary text-white px-6 py-2 rounded-lg hover:bg-accent transition">
            Continue Shopping
          </a>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen bg-secondary py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-8">Shopping Cart</h1>

        <div className="space-y-4">
          {items.map(item => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-lg p-4 flex gap-4 items-center"
            >
              <img src={item.image} alt={item.pizzaName} className="w-20 h-20 object-cover rounded" />

              <div className="flex-1">
                <h3 className="font-semibold text-secondary">{item.pizzaName}</h3>
                <p className="text-sm text-gray-600">{item.base.name}</p>
                <p className="text-sm text-gray-600">₹{item.price} per unit</p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleQuantityChange(item.id, (item.quantity ?? 1) - 1)}
                  className="px-3 py-1 bg-gray-300 rounded hover:bg-gray-400"
                >
                  -
                </button>
                <input
                  type="number"
                  value={item.quantity ?? 1}
                  readOnly
                  className="w-12 text-center border rounded"
                />
                <button
                  onClick={() => handleQuantityChange(item.id, (item.quantity ?? 1) + 1)}
                  className="px-3 py-1 bg-gray-300 rounded hover:bg-gray-400"
                >
                  +
                </button>
              </div>

              <div className="text-right mr-4">
                <p className="font-semibold text-secondary">₹{item.price * item.quantity}</p>
              </div>

              <button
                onClick={() => handleRemove(item.id)}
                className="text-red-500 hover:text-red-700 transition"
              >
                <FaTrash />
              </button>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-lg p-6 mt-8"
        >
          <div className="space-y-2 mb-6">
            <div className="flex justify-between">
              <span>Subtotal:</span>
              <span>₹{totalPrice}</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery:</span>
              <span>₹50</span>
            </div>
            <div className="border-t pt-2 flex justify-between font-semibold text-lg">
              <span>Total:</span>
              <span className="text-primary">₹{totalPrice + 50}</span>
            </div>
          </div>

          <button onClick={handleProceedToCheckout} className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-accent transition">
            Proceed to Checkout
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
}
