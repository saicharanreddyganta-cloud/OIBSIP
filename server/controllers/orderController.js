import Order from '../models/Order.js';
import Inventory from '../models/Inventory.js';
import Razorpay from 'razorpay';

// Initialize Razorpay lazily to ensure env vars are loaded
const getRazorpayInstance = () => {
  return new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
  });
};

const isMockPayment = () => {
  return (
    process.env.NODE_ENV !== 'production' &&
    (!process.env.RAZORPAY_KEY_ID || process.env.RAZORPAY_KEY_ID.includes('dummy') || process.env.RAZORPAY_KEY_SECRET.includes('dummy'))
  );
};

const sanitizeOrderItems = (items = []) => {
  return items.map(item => {
    const { _id, id, ...rest } = item;
    return rest;
  });
};

export const createOrder = async (req, res) => {
  try {
    const { items, deliveryAddress, totalAmount } = req.body;
    const sanitizedItems = sanitizeOrderItems(items);

    const order = new Order({
      userId: req.userId,
      items: sanitizedItems,
      deliveryAddress,
      totalAmount,
      orderStatus: 'Order Received',
    });

    await order.save();

    if (isMockPayment()) {
      order.payment.razorpayOrderId = `mock_order_${order._id}`;
      await order.save();

      return res.status(201).json({
        success: true,
        order,
        razorpayOrderId: order.payment.razorpayOrderId,
        key: process.env.RAZORPAY_KEY_ID || 'rzp_test_dummy_key_id',
      });
    }

    const razorpay = getRazorpayInstance();
    const razorpayOrder = await razorpay.orders.create({
      amount: totalAmount * 100,
      currency: 'INR',
      receipt: order._id.toString(),
    });

    order.payment.razorpayOrderId = razorpayOrder.id;
    await order.save();

    res.status(201).json({
      success: true,
      order,
      razorpayOrderId: razorpayOrder.id,
      key: process.env.RAZORPAY_KEY_ID,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const verifyPayment = async (req, res) => {
  try {
    const { orderId, razorpayOrderId, razorpayPaymentId, razorpaySignature } = req.body;

    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    if (isMockPayment()) {
      order.payment.razorpayOrderId = order.payment.razorpayOrderId || razorpayOrderId || `mock_order_${order._id}`;
      order.payment.razorpayPaymentId = razorpayPaymentId || `mock_payment_${Date.now()}`;
      order.payment.razorpaySignature = razorpaySignature || 'mock_signature';
      order.payment.status = 'COMPLETED';
      await order.save();

      return res.json({ success: true, message: 'Mock payment verified', order });
    }

    order.payment.razorpayPaymentId = razorpayPaymentId;
    order.payment.razorpaySignature = razorpaySignature;
    order.payment.status = 'COMPLETED';
    await order.save();

    // Deduct inventory
    for (const item of order.items) {
      if (item.base) {
        await Inventory.findOneAndUpdate(
          { name: item.base.name, category: 'BASE' },
          { $inc: { quantity: -1 } }
        );
      }
      if (item.sauce) {
        await Inventory.findOneAndUpdate(
          { name: item.sauce.name, category: 'SAUCE' },
          { $inc: { quantity: -1 } }
        );
      }
      if (item.cheese) {
        await Inventory.findOneAndUpdate(
          { name: item.cheese.name, category: 'CHEESE' },
          { $inc: { quantity: -item.quantity } }
        );
      }
      for (const veggie of item.veggies) {
        await Inventory.findOneAndUpdate(
          { name: veggie.name, category: 'VEGETABLE' },
          { $inc: { quantity: -item.quantity } }
        );
      }
      for (const meat of item.meat) {
        await Inventory.findOneAndUpdate(
          { name: meat.name, category: 'MEAT' },
          { $inc: { quantity: -item.quantity } }
        );
      }
    }

    res.json({ success: true, message: 'Payment verified', order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getUserOrders = async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.userId }).sort({ createdAt: -1 });
    res.json({ success: true, orders });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getOrderDetails = async (req, res) => {
  try {
    const { orderId } = req.params;
    const order = await Order.findOne({ _id: orderId, userId: req.userId });

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    res.json({ success: true, order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateOrderStatus = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { orderStatus } = req.body;

    const order = await Order.findByIdAndUpdate(
      orderId,
      { orderStatus, updatedAt: new Date() },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    res.json({ success: true, message: 'Order status updated', order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json({ success: true, orders });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getOrderAnalytics = async (req, res) => {
  try {
    const totalOrders = await Order.countDocuments();
    const totalRevenue = await Order.aggregate([
      { $match: { 'payment.status': 'COMPLETED' } },
      { $group: { _id: null, total: { $sum: '$totalAmount' } } },
    ]);

    const ordersByStatus = await Order.aggregate([
      { $group: { _id: '$orderStatus', count: { $sum: 1 } } },
    ]);

    res.json({
      success: true,
      totalOrders,
      totalRevenue: totalRevenue[0]?.total || 0,
      ordersByStatus,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
