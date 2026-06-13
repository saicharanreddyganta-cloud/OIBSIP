import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Common/Navbar.jsx';
import Footer from '../components/Common/Footer.jsx';
import { userService } from '../services/userService.js';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import { FaHome, FaBriefcase, FaMapMarkerAlt, FaPlus, FaTrash, FaCheckCircle, FaChevronLeft } from 'react-icons/fa';

export default function AddressPage() {
  const { isAuthenticated } = useSelector(state => state.auth);
  const [addresses, setAddresses] = useState([]);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [editingAddressId, setEditingAddressId] = useState(null);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    houseNo: '',
    street: '',
    area: '',
    city: '',
    state: '',
    country: 'India',
    pincode: '',
    landmark: '',
    addressType: 'Home',
    isDefault: false,
  });

  useEffect(() => {
    if (!isAuthenticated) {
      toast.error('Please login to view addresses');
      navigate('/login');
      return;
    }
    fetchAddresses();
  }, [isAuthenticated]);

  const fetchAddresses = async () => {
    try {
      const res = await userService.getAddresses();
      setAddresses(res.addresses || []);
    } catch (error) {
      toast.error('Failed to load addresses');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSaveAddress = async (e) => {
    e.preventDefault();
    try {
      if (editingAddressId) {
        await userService.updateAddress(editingAddressId, formData);
        toast.success('Address updated successfully');
      } else {
        await userService.addAddress(formData);
        toast.success('Address added successfully');
      }
      resetForm();
      await fetchAddresses();
    } catch (error) {
      toast.error(editingAddressId ? 'Failed to update address' : 'Failed to add address');
    }
  };

  const handleEditAddress = (addr) => {
    setEditingAddressId(addr._id);
    setFormData({
      fullName: addr.fullName,
      phoneNumber: addr.phoneNumber,
      houseNo: addr.houseNo,
      street: addr.street,
      area: addr.area,
      city: addr.city,
      state: addr.state,
      country: addr.country || 'India',
      pincode: addr.pincode,
      landmark: addr.landmark || '',
      addressType: addr.addressType || 'Home',
      isDefault: addr.isDefault || false,
    });
    setShowAddressForm(true);
  };

  const handleDeleteAddress = async (addressId) => {
    if (window.confirm('Are you sure you want to delete this address?')) {
      try {
        await userService.deleteAddress(addressId);
        toast.success('Address deleted successfully');
        await fetchAddresses();
      } catch (error) {
        toast.error('Failed to delete address');
      }
    }
  };

  const handleSetDefault = async (addressId) => {
    try {
      await userService.setDefaultAddress(addressId);
      toast.success('Default address updated');
      await fetchAddresses();
    } catch (error) {
      toast.error('Failed to set default address');
    }
  };

  const resetForm = () => {
    setEditingAddressId(null);
    setShowAddressForm(false);
    setFormData({
      fullName: '',
      phoneNumber: '',
      houseNo: '',
      street: '',
      area: '',
      city: '',
      state: '',
      country: 'India',
      pincode: '',
      landmark: '',
      addressType: 'Home',
      isDefault: false,
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-secondary flex items-center justify-center text-white">
        <div className="text-xl">Loading addresses...</div>
      </div>
    );
  }

  return (
    <div className="bg-secondary min-h-screen text-white flex flex-col justify-between">
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 py-12 w-full flex-grow">
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate('/profile')} className="hover:text-primary transition p-2 bg-white bg-opacity-10 rounded-full">
              <FaChevronLeft />
            </button>
            <h1 className="text-3xl md:text-4xl font-bold">My Addresses</h1>
          </div>
          
          {!showAddressForm && (
            <button
              onClick={() => { resetForm(); setShowAddressForm(true); }}
              className="bg-primary px-4 py-2 rounded-lg hover:bg-accent transition flex items-center gap-2 font-semibold shadow-lg"
            >
              <FaPlus /> Add Address
            </button>
          )}
        </div>

        {showAddressForm ? (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white bg-opacity-10 backdrop-blur-md rounded-xl p-8 border border-white border-opacity-10 mb-8"
          >
            <h2 className="text-2xl font-semibold mb-6">
              {editingAddressId ? 'Edit Address' : 'Add New Address'}
            </h2>
            <form onSubmit={handleSaveAddress} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1 text-gray-300">Full Name</label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 bg-gray-800 rounded-lg border border-gray-700 text-white focus:outline-none focus:border-primary"
                    placeholder="E.g., John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1 text-gray-300">Phone Number</label>
                  <input
                    type="tel"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 bg-gray-800 rounded-lg border border-gray-700 text-white focus:outline-none focus:border-primary"
                    placeholder="10-digit number"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-1">
                  <label className="block text-sm font-medium mb-1 text-gray-300">Flat/House No.</label>
                  <input
                    type="text"
                    name="houseNo"
                    value={formData.houseNo}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 bg-gray-800 rounded-lg border border-gray-700 text-white focus:outline-none focus:border-primary"
                    placeholder="House/Flat No."
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-1 text-gray-300">Street / Road Name</label>
                  <input
                    type="text"
                    name="street"
                    value={formData.street}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 bg-gray-800 rounded-lg border border-gray-700 text-white focus:outline-none focus:border-primary"
                    placeholder="Street name, Apartment name"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1 text-gray-300">Area / Colony</label>
                  <input
                    type="text"
                    name="area"
                    value={formData.area}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 bg-gray-800 rounded-lg border border-gray-700 text-white focus:outline-none focus:border-primary"
                    placeholder="Area, Sector, Village"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1 text-gray-300">Landmark (Optional)</label>
                  <input
                    type="text"
                    name="landmark"
                    value={formData.landmark}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 bg-gray-800 rounded-lg border border-gray-700 text-white focus:outline-none focus:border-primary"
                    placeholder="E.g. Near Apollo Hospital"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1 text-gray-300">City</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 bg-gray-800 rounded-lg border border-gray-700 text-white focus:outline-none focus:border-primary"
                    placeholder="City"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1 text-gray-300">State</label>
                  <input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 bg-gray-800 rounded-lg border border-gray-700 text-white focus:outline-none focus:border-primary"
                    placeholder="State"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1 text-gray-300">Pincode</label>
                  <input
                    type="text"
                    name="pincode"
                    value={formData.pincode}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 bg-gray-800 rounded-lg border border-gray-700 text-white focus:outline-none focus:border-primary"
                    placeholder="6-digit pincode"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1 text-gray-300">Country</label>
                  <input
                    type="text"
                    name="country"
                    value={formData.country}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 bg-gray-800 rounded-lg border border-gray-700 text-white focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-gray-300 font-semibold">Address Type</label>
                <div className="flex gap-4">
                  {['Home', 'Work', 'Other'].map(type => (
                    <label
                      key={type}
                      className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg border cursor-pointer font-semibold transition ${
                        formData.addressType === type
                          ? 'border-primary bg-primary bg-opacity-20 text-primary'
                          : 'border-gray-700 bg-gray-800 text-gray-400 hover:border-gray-600'
                      }`}
                    >
                      <input
                        type="radio"
                        name="addressType"
                        value={type}
                        checked={formData.addressType === type}
                        onChange={handleInputChange}
                        className="sr-only"
                      />
                      {type === 'Home' && <FaHome />}
                      {type === 'Work' && <FaBriefcase />}
                      {type === 'Other' && <FaMapMarkerAlt />}
                      {type}
                    </label>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="isDefault"
                  name="isDefault"
                  checked={formData.isDefault}
                  onChange={handleInputChange}
                  className="rounded bg-gray-800 border-gray-700 text-primary focus:ring-primary h-4 w-4"
                />
                <label htmlFor="isDefault" className="text-sm text-gray-300 cursor-pointer">Set as default address</label>
              </div>

              <div className="flex gap-4 pt-4 border-t border-gray-700">
                <button
                  type="button"
                  onClick={resetForm}
                  className="flex-1 bg-gray-700 hover:bg-gray-600 text-white py-3 rounded-lg font-semibold transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-primary hover:bg-accent text-white py-3 rounded-lg font-semibold transition shadow-lg"
                >
                  Save Address
                </button>
              </div>
            </form>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {addresses.length === 0 ? (
              <div className="col-span-2 text-center py-12 bg-white bg-opacity-5 rounded-xl border border-dashed border-gray-700 text-gray-400">
                <FaMapMarkerAlt className="text-4xl mx-auto mb-3 text-gray-600" />
                <p className="text-lg font-semibold">No addresses added yet</p>
                <p className="text-sm">Please add an address to start ordering</p>
              </div>
            ) : (
              addresses.map(addr => (
                <motion.div
                  key={addr._id}
                  whileHover={{ scale: 1.01 }}
                  className="bg-white bg-opacity-10 backdrop-blur-md rounded-xl p-6 border border-white border-opacity-10 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex justify-between items-start mb-3">
                      <span className="flex items-center gap-2 font-semibold bg-white bg-opacity-20 px-3 py-1 rounded-full text-xs">
                        {addr.addressType === 'Home' && <FaHome />}
                        {addr.addressType === 'Work' && <FaBriefcase />}
                        {addr.addressType === 'Other' && <FaMapMarkerAlt />}
                        {addr.addressType}
                      </span>
                      {addr.isDefault && (
                        <span className="flex items-center gap-1 text-xs text-green-400 font-semibold bg-green-500 bg-opacity-10 px-2 py-0.5 rounded">
                          <FaCheckCircle /> Default
                        </span>
                      )}
                    </div>

                    <h3 className="font-bold text-lg mb-1">{addr.fullName}</h3>
                    <p className="text-sm text-gray-300 font-semibold mb-2">{addr.phoneNumber}</p>
                    <p className="text-sm text-gray-400">{addr.houseNo}, {addr.street}</p>
                    <p className="text-sm text-gray-400">{addr.area}</p>
                    {addr.landmark && <p className="text-xs text-gray-500 mb-1">Landmark: {addr.landmark}</p>}
                    <p className="text-sm text-gray-400">{addr.city}, {addr.state} - {addr.pincode}</p>
                  </div>

                  <div className="flex gap-4 pt-4 mt-6 border-t border-white border-opacity-5">
                    {!addr.isDefault && (
                      <button
                        onClick={() => handleSetDefault(addr._id)}
                        className="text-sm text-gray-400 hover:text-white transition mr-auto"
                      >
                        Set Default
                      </button>
                    )}
                    <button
                      onClick={() => handleEditAddress(addr)}
                      className="text-sm text-blue-400 hover:text-blue-300 transition font-semibold"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteAddress(addr._id)}
                      className="text-sm text-red-400 hover:text-red-300 transition font-semibold"
                    >
                      Delete
                    </button>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
