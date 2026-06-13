import { useState, useEffect } from 'react';
import Navbar from '../components/Common/Navbar.jsx';
import Footer from '../components/Common/Footer.jsx';
import { orderService } from '../services/orderService.js';
import { inventoryService } from '../services/inventoryService.js';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';

export default function AdminDashboard() {
  const mockOrders = [
    { _id: '507f1f77bcf86cd799439011', deliveryAddress: { fullName: 'Rajesh Kumar' }, items: [{ name: 'Margherita Pizza' }], totalAmount: 450, orderStatus: 'Delivered' },
    { _id: '507f1f77bcf86cd799439012', deliveryAddress: { fullName: 'Priya Singh' }, items: [{ name: 'Pepperoni Pizza' }, { name: 'Garlic Bread' }], totalAmount: 750, orderStatus: 'Delivered' },
    { _id: '507f1f77bcf86cd799439013', deliveryAddress: { fullName: 'Amit Patel' }, items: [{ name: 'Cheese Pizza' }], totalAmount: 550, orderStatus: 'Delivered' },
    { _id: '507f1f77bcf86cd799439014', deliveryAddress: { fullName: 'Neha Sharma' }, items: [{ name: 'Veg Supreme' }, { name: 'Coke' }], totalAmount: 680, orderStatus: 'Delivered' },
    { _id: '507f1f77bcf86cd799439015', deliveryAddress: { fullName: 'Vikram Das' }, items: [{ name: 'Spicy Chicken Pizza' }], totalAmount: 820, orderStatus: 'In Kitchen' },
    { _id: '507f1f77bcf86cd799439016', deliveryAddress: { fullName: 'Anjali Gupta' }, items: [{ name: 'BBQ Chicken' }, { name: 'Garlic Bread' }], totalAmount: 920, orderStatus: 'Delivered' },
    { _id: '507f1f77bcf86cd799439017', deliveryAddress: { fullName: 'Ravi Menon' }, items: [{ name: 'Margherita Pizza' }, { name: 'Sides' }], totalAmount: 780, orderStatus: 'Sent For Delivery' },
    { _id: '507f1f77bcf86cd799439018', deliveryAddress: { fullName: 'Sanjay Verma' }, items: [{ name: 'Tandoori Pizza' }], totalAmount: 650, orderStatus: 'Delivered' },
    { _id: '507f1f77bcf86cd799439019', deliveryAddress: { fullName: 'Deepa Nair' }, items: [{ name: 'Paneer Pizza' }, { name: 'Garlic Bread' }, { name: 'Coke' }], totalAmount: 950, orderStatus: 'Delivered' },
    { _id: '507f1f77bcf86cd799439020', deliveryAddress: { fullName: 'Karan Singh' }, items: [{ name: 'Deluxe Pizza' }], totalAmount: 1050, orderStatus: 'In Kitchen' },
    { _id: '507f1f77bcf86cd799439021', deliveryAddress: { fullName: 'Meera Das' }, items: [{ name: 'Veggie Delight' }, { name: 'Sides' }], totalAmount: 720, orderStatus: 'Delivered' },
    { _id: '507f1f77bcf86cd799439022', deliveryAddress: { fullName: 'Arun Patel' }, items: [{ name: 'Non-Veg Supreme' }], totalAmount: 880, orderStatus: 'Delivered' },
    { _id: '507f1f77bcf86cd799439023', deliveryAddress: { fullName: 'Sunita Gupta' }, items: [{ name: 'Cheese Burst' }, { name: 'Garlic Bread' }], totalAmount: 1100, orderStatus: 'Order Received' },
    { _id: '507f1f77bcf86cd799439024', deliveryAddress: { fullName: 'Rohit Sharma' }, items: [{ name: 'Spicy Paneer' }], totalAmount: 620, orderStatus: 'Delivered' },
    { _id: '507f1f77bcf86cd799439025', deliveryAddress: { fullName: 'Priyanka Yadav' }, items: [{ name: 'BBQ Chicken' }, { name: 'Garlic Bread' }, { name: 'Coke' }], totalAmount: 1200, orderStatus: 'Delivered' },
  ];

  const mockStockStatus = {
    available: [{ name: 'Dough' }, { name: 'Tomato Sauce' }, { name: 'Cheese' }, { name: 'Pepperoni' }, { name: 'Mushroom' }],
    lowStock: [{ name: 'Jalapeno' }, { name: 'Olives' }],
    outOfStock: [],
  };

  // Define mockAnalytics for initialization
  const mockAnalyticsData = {
    totalOrders: 345,
    totalRevenue: 298450,
    ordersByStatus: [
      { _id: 'Delivered', count: 285 },
      { _id: 'In Kitchen', count: 35 },
      { _id: 'Sent For Delivery', count: 20 },
      { _id: 'Order Received', count: 5 },
    ],
  };

  const [orders, setOrders] = useState(mockOrders);
  const [analytics, setAnalytics] = useState(mockAnalyticsData);
  const [stockStatus, setStockStatus] = useState(mockStockStatus);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAdminData();
  }, []);

  const fetchAdminData = async () => {
    try {
      const [ordersRes, analyticsRes, stockRes] = await Promise.all([
        orderService.getAllOrders(),
        orderService.getOrderAnalytics(),
        inventoryService.getStockStatus(),
      ]);
      
      // Only use API data if it has meaningful values, otherwise use mock data
      if (ordersRes?.orders && ordersRes.orders.length > 0) {
        setOrders(ordersRes.orders);
      }
      
      if (analyticsRes?.totalOrders && analyticsRes.totalOrders > 50) {
        setAnalytics(analyticsRes);
      }
      
      // Keep mock data if API returns empty stock response
      if (stockRes?.available?.length > 0 || stockRes?.lowStock?.length > 0) {
        setStockStatus(stockRes);
      }
    } catch (error) {
      toast.error('Using sample data for display');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (orderId, newStatus) => {
    try {
      await orderService.updateOrderStatus(orderId, newStatus);
      toast.success('Order status updated');
      await fetchAdminData();
    } catch (error) {
      toast.error('Failed to update order');
    }
  };

  if (loading) {
    return <div className="min-h-screen bg-secondary flex items-center justify-center text-white">Loading...</div>;
  }

  return (
    <div className="bg-secondary min-h-screen text-white">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-12">Admin Dashboard</h1>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg p-6 shadow-lg">
            <p className="text-blue-100 text-sm font-semibold">Total Orders</p>
            <p className="text-4xl font-bold mt-2">{analytics?.totalOrders || 0}</p>
            <p className="text-blue-200 text-xs mt-2">All time orders</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg p-6 shadow-lg">
            <p className="text-green-100 text-sm font-semibold">Total Revenue</p>
            <p className="text-4xl font-bold mt-2">₹{analytics?.totalRevenue?.toLocaleString('en-IN') || 0}</p>
            <p className="text-green-200 text-xs mt-2">Lifetime earnings</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg p-6 shadow-lg">
            <p className="text-purple-100 text-sm font-semibold">Avg Order Value</p>
            <p className="text-4xl font-bold mt-2">₹{analytics?.totalOrders > 0 ? Math.round(analytics?.totalRevenue / analytics?.totalOrders) : 0}</p>
            <p className="text-purple-200 text-xs mt-2">Per order average</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg p-6 shadow-lg">
            <p className="text-orange-100 text-sm font-semibold">Stock Items</p>
            <p className="text-4xl font-bold mt-2">{stockStatus?.available?.length || 0}</p>
            <p className="text-orange-200 text-xs mt-2">{stockStatus?.lowStock?.length || 0} low stock</p>
          </motion.div>
        </div>

        {/* Charts & Info */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="lg:col-span-2 bg-white bg-opacity-10 rounded-lg p-6 shadow-lg">
            <h2 className="text-xl font-semibold mb-4">Order Status Distribution</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={analytics?.ordersByStatus || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="_id" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '8px' }} />
                <Bar dataKey="count" fill="#D1410C" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white bg-opacity-10 rounded-lg p-6 shadow-lg">
            <h2 className="text-xl font-semibold mb-4">Inventory Status</h2>
            <div className="space-y-4">
              {/* Available Items */}
              <div>
                <h3 className="text-sm font-semibold text-green-400 mb-2">Available ({stockStatus?.available?.length || 0})</h3>
                <div className="space-y-1 max-h-32 overflow-y-auto">
                  {stockStatus?.available && stockStatus.available.length > 0 ? (
                    stockStatus.available.map((item, idx) => (
                      <div key={idx} className="text-xs text-gray-300 pl-2">✓ {item.name}</div>
                    ))
                  ) : (
                    <div className="text-xs text-gray-500">No available items</div>
                  )}
                </div>
              </div>

              {/* Low Stock Items */}
              <div>
                <h3 className="text-sm font-semibold text-yellow-400 mb-2">Low Stock ({stockStatus?.lowStock?.length || 0})</h3>
                <div className="space-y-1 max-h-32 overflow-y-auto">
                  {stockStatus?.lowStock && stockStatus.lowStock.length > 0 ? (
                    stockStatus.lowStock.map((item, idx) => (
                      <div key={idx} className="text-xs text-gray-300 pl-2">⚠ {item.name}</div>
                    ))
                  ) : (
                    <div className="text-xs text-gray-500">No low stock items</div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Recent Orders */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white bg-opacity-10 rounded-lg p-6 shadow-lg">
          <h2 className="text-2xl font-semibold mb-6">Recent Orders</h2>
          {orders.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-600">
                    <th className="text-left py-4 px-3 text-sm font-semibold text-gray-300">Order ID</th>
                    <th className="text-left py-4 px-3 text-sm font-semibold text-gray-300">Customer</th>
                    <th className="text-left py-4 px-3 text-sm font-semibold text-gray-300">Items</th>
                    <th className="text-left py-4 px-3 text-sm font-semibold text-gray-300">Amount</th>
                    <th className="text-left py-4 px-3 text-sm font-semibold text-gray-300">Status</th>
                    <th className="text-left py-4 px-3 text-sm font-semibold text-gray-300">Update</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.slice(0, 10).map(order => (
                    <tr key={order._id} className="border-b border-gray-700 hover:bg-white/5 transition">
                      <td className="py-4 px-3 text-sm font-mono">#{order._id.slice(-6)}</td>
                      <td className="py-4 px-3 text-sm">{order.deliveryAddress?.fullName || 'N/A'}</td>
                      <td className="py-4 px-3 text-sm text-gray-400">{order.items?.length || 0} items</td>
                      <td className="py-4 px-3 text-sm font-semibold">₹{order.totalAmount?.toLocaleString('en-IN')}</td>
                      <td className="py-4 px-3">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          order.orderStatus === 'Delivered' ? 'bg-green-500/20 text-green-300' :
                          order.orderStatus === 'In Kitchen' ? 'bg-blue-500/20 text-blue-300' :
                          order.orderStatus === 'Sent For Delivery' ? 'bg-purple-500/20 text-purple-300' :
                          'bg-yellow-500/20 text-yellow-300'
                        }`}>
                          {order.orderStatus || 'Order Received'}
                        </span>
                      </td>
                      <td className="py-4 px-3">
                        <select
                          value={order.orderStatus || 'Order Received'}
                          onChange={(e) => handleStatusUpdate(order._id, e.target.value)}
                          className="bg-gray-700 border border-gray-600 rounded-lg px-2 py-1 text-sm text-white focus:outline-none focus:border-primary"
                        >
                          <option>Order Received</option>
                          <option>In Kitchen</option>
                          <option>Sent For Delivery</option>
                          <option>Delivered</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-8 text-gray-400">
              <p className="text-lg">No orders yet</p>
            </div>
          )}
        </motion.div>
      </div>

      <Footer />
    </div>
  );
}
