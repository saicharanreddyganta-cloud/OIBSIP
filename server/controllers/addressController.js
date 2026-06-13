import User from '../models/User.js';

export const getAddresses = async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    res.json({ success: true, addresses: user.addresses });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const addAddress = async (req, res) => {
  try {
    const { fullName, phoneNumber, houseNo, street, area, city, state, country, pincode, landmark, addressType, isDefault } = req.body;

    const user = await User.findById(req.userId);

    if (isDefault) {
      user.addresses.forEach(addr => addr.isDefault = false);
    }

    const newAddress = {
      fullName,
      phoneNumber,
      houseNo,
      street,
      area,
      city,
      state,
      country,
      pincode,
      landmark,
      addressType,
      isDefault: isDefault || false,
    };

    user.addresses.push(newAddress);
    await user.save();

    res.status(201).json({ success: true, message: 'Address added', address: newAddress });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateAddress = async (req, res) => {
  try {
    const { addressId } = req.params;
    const { fullName, phoneNumber, houseNo, street, area, city, state, country, pincode, landmark, addressType, isDefault } = req.body;

    const user = await User.findById(req.userId);
    const address = user.addresses.id(addressId);

    if (!address) {
      return res.status(404).json({ success: false, message: 'Address not found' });
    }

    if (isDefault) {
      user.addresses.forEach(addr => addr.isDefault = false);
    }

    address.fullName = fullName;
    address.phoneNumber = phoneNumber;
    address.houseNo = houseNo;
    address.street = street;
    address.area = area;
    address.city = city;
    address.state = state;
    address.country = country;
    address.pincode = pincode;
    address.landmark = landmark;
    address.addressType = addressType;
    address.isDefault = isDefault || false;

    await user.save();

    res.json({ success: true, message: 'Address updated', address });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteAddress = async (req, res) => {
  try {
    const { addressId } = req.params;
    const user = await User.findById(req.userId);

    user.addresses.id(addressId).deleteOne();
    await user.save();

    res.json({ success: true, message: 'Address deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const setDefaultAddress = async (req, res) => {
  try {
    const { addressId } = req.params;
    const user = await User.findById(req.userId);

    user.addresses.forEach(addr => addr.isDefault = false);
    const address = user.addresses.id(addressId);
    address.isDefault = true;

    await user.save();

    res.json({ success: true, message: 'Default address set', address });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.userId).select('-password');
    res.json({ success: true, user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
