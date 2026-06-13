import express from 'express';
import { protect, adminOnly } from '../middleware/auth.js';
import { createOrder, verifyPayment, getUserOrders, getOrderDetails, updateOrderStatus, getAllOrders, getOrderAnalytics } from '../controllers/orderController.js';

const router = express.Router();

router.post('/create', protect, createOrder);
router.post('/verify-payment', protect, verifyPayment);
router.get('/my-orders', protect, getUserOrders);
router.get('/:orderId', protect, getOrderDetails);
router.put('/:orderId/status', protect, adminOnly, updateOrderStatus);
router.get('/', protect, adminOnly, getAllOrders);
router.get('/admin/analytics', protect, adminOnly, getOrderAnalytics);

export default router;
