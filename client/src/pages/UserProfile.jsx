import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import Navbar from '../components/Common/Navbar.jsx';
import Footer from '../components/Common/Footer.jsx';
import { userService } from '../services/userService.js';
import { orderService } from '../services/orderService.js';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';

export default function UserProfile() {
  const { user } = useSelector(state => state.auth);
  const [addresses, setAddresses] = useState([]);
  const [orders, setOrders] = useState([]);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    houseNo: '',
    street: '',
    area: '',
    city: '',
    state: '',
    country: '',
    pincode: '',
    landmark: '',
    addressType: 'Home',
    isDefault: false,
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [addressRes, orderRes] = await Promise.all([
        userService.getAddresses(),
        orderService.getUserOrders(),
      ]);
      setAddresses(addressRes.addresses || []);
      setOrders(orderRes.orders || []);
    } catch (error) {
      toast.error('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const handleAddAddress = async (e) => {
    e.preventDefault();
    try {
      await userService.addAddress(formData);
      toast.success('Address added successfully');
      setShowAddressForm(false);
      setFormData({
        fullName: '',
        phoneNumber: '',
        houseNo: '',
        street: '',
        area: '',
        city: '',
        state: '',
        country: '',
        pincode: '',
        landmark: '',
        addressType: 'Home',
        isDefault: false,
      });
      await fetchData();
    } catch (error) {
      toast.error('Failed to add address');
    }
  };

  const handleDeleteAddress = async (addressId) => {
    try {
      await userService.deleteAddress(addressId);
      toast.success('Address deleted');
      await fetchData();
    } catch (error) {
      toast.error('Failed to delete address');
    }
  };

  if (loading) {
    return <div className="min-h-screen bg-secondary flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="bg-secondary min-h-screen text-white">
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-8">My Profile</h1>

        {/* User Info */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white bg-opacity-10 rounded-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold mb-4">Personal Information</h2>
          <div className="space-y-2">
            <p><span className="font-semibold">Name:</span> {user?.name}</p>
            <p><span className="font-semibold">Email:</span> {user?.email}</p>
            <p><span className="font-semibold">Phone:</span> {user?.phone || 'Not added'}</p>
          </div>
        </motion.div>

        {/* Addresses */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white bg-opacity-10 rounded-lg p-6 mb-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-semibold">My Addresses</h2>
            <Link
              to="/address"
              className="bg-primary px-4 py-2 rounded hover:bg-accent transition font-semibold"
            >
              Manage Addresses
            </Link>
          </div>

          <div className="space-y-3">
            {addresses.length === 0 ? (
              <p className="text-gray-400">No addresses added yet</p>
            ) : (
              addresses.map(addr => (
                <div key={addr._id} className="bg-secondary rounded p-4 flex justify-between items-start">
                  <div>
                    <p className="font-semibold">{addr.fullName} {addr.isDefault && <span className="text-accent text-xs">(Default)</span>}</p>
                    <p className="text-sm text-gray-400">{addr.houseNo}, {addr.street}, {addr.area}</p>
                    <p className="text-sm text-gray-400">{addr.city}, {addr.state} - {addr.pincode}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </motion.div>

        {/* Recent Orders */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white bg-opacity-10 rounded-lg p-6">
          <h2 className="text-2xl font-semibold mb-6">Recent Orders</h2>
          <div className="space-y-4">
            {orders.length === 0 ? (
              <p className="text-gray-400">No orders yet</p>
            ) : (
              orders.slice(0, 5).map(order => (
                <div key={order._id} className="bg-secondary rounded p-4 flex justify-between items-center">
                  <div>
                    <p className="font-semibold">Order #{order._id.slice(-6)}</p>
                    <p className="text-sm text-gray-400">₹{order.totalAmount}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-accent">{order.orderStatus}</p>
                    <p className="text-sm text-gray-400">{new Date(order.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </motion.div>
      </div>

      <Footer />
    </div>
  );
}
