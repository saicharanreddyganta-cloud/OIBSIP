import API from './api.js';

export const orderService = {
  createOrder: async (orderData) => {
    const response = await API.post('/orders/create', orderData);
    return response.data;
  },

  verifyPayment: async (paymentData) => {
    const response = await API.post('/orders/verify-payment', paymentData);
    return response.data;
  },

  getUserOrders: async () => {
    const response = await API.get('/orders/my-orders');
    return response.data;
  },

  getOrderDetails: async (orderId) => {
    const response = await API.get(`/orders/${orderId}`);
    return response.data;
  },

  updateOrderStatus: async (orderId, orderStatus) => {
    const response = await API.put(`/orders/${orderId}/status`, { orderStatus });
    return response.data;
  },

  getAllOrders: async () => {
    const response = await API.get('/orders');
    return response.data;
  },

  getOrderAnalytics: async () => {
    const response = await API.get('/orders/admin/analytics');
    return response.data;
  },
};
