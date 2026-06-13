import API from './api.js';

export const inventoryService = {
  getInventory: async () => {
    const response = await API.get('/inventory');
    return response.data;
  },

  getInventoryByCategory: async (category) => {
    const response = await API.get(`/inventory/category/${category}`);
    return response.data;
  },

  getStockStatus: async () => {
    const response = await API.get('/inventory/stock/status');
    return response.data;
  },

  addInventoryItem: async (item) => {
    const response = await API.post('/inventory/add', item);
    return response.data;
  },

  updateInventoryItem: async (itemId, item) => {
    const response = await API.put(`/inventory/${itemId}`, item);
    return response.data;
  },

  deleteInventoryItem: async (itemId) => {
    const response = await API.delete(`/inventory/${itemId}`);
    return response.data;
  },

  checkLowStock: async () => {
    const response = await API.post('/inventory/check-low-stock');
    return response.data;
  },
};
