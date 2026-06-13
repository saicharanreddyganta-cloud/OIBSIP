import API from './api.js';

export const userService = {
  getUserProfile: async () => {
    const response = await API.get('/user/profile');
    return response.data;
  },

  getAddresses: async () => {
    const response = await API.get('/user/addresses');
    return response.data;
  },

  addAddress: async (address) => {
    const response = await API.post('/user/addresses', address);
    return response.data;
  },

  updateAddress: async (addressId, address) => {
    const response = await API.put(`/user/addresses/${addressId}`, address);
    return response.data;
  },

  deleteAddress: async (addressId) => {
    const response = await API.delete(`/user/addresses/${addressId}`);
    return response.data;
  },

  setDefaultAddress: async (addressId) => {
    const response = await API.patch(`/user/addresses/${addressId}/default`);
    return response.data;
  },
};
