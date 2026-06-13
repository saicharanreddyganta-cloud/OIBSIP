import Inventory from '../models/Inventory.js';
import { sendLowStockAlert } from '../services/emailService.js';

export const getInventory = async (req, res) => {
  try {
    const inventory = await Inventory.find();
    res.json({ success: true, inventory });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getInventoryByCategory = async (req, res) => {
  try {
    const { category } = req.params;
    const items = await Inventory.find({ category });
    res.json({ success: true, items });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const addInventoryItem = async (req, res) => {
  try {
    const { name, image, category, quantity, price, threshold } = req.body;

    const item = new Inventory({
      name,
      image,
      category,
      quantity,
      price,
      threshold,
    });

    await item.save();
    res.status(201).json({ success: true, message: 'Item added', item });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateInventoryItem = async (req, res) => {
  try {
    const { itemId } = req.params;
    const { name, image, quantity, price, threshold } = req.body;

    const item = await Inventory.findByIdAndUpdate(
      itemId,
      { name, image, quantity, price, threshold, updatedAt: new Date() },
      { new: true }
    );

    if (!item) {
      return res.status(404).json({ success: false, message: 'Item not found' });
    }

    res.json({ success: true, message: 'Item updated', item });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteInventoryItem = async (req, res) => {
  try {
    const { itemId } = req.params;
    const item = await Inventory.findByIdAndDelete(itemId);

    if (!item) {
      return res.status(404).json({ success: false, message: 'Item not found' });
    }

    res.json({ success: true, message: 'Item deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getStockStatus = async (req, res) => {
  try {
    const available = await Inventory.find({ $expr: { $gt: ['$quantity', '$threshold'] } });
    const lowStock = await Inventory.find({
      $expr: {
        $and: [
          { $gt: ['$quantity', 0] },
          { $lte: ['$quantity', '$threshold'] },
        ],
      },
    });
    const outOfStock = await Inventory.find({ quantity: 0 });

    res.json({ success: true, available, lowStock, outOfStock });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const checkLowStock = async (req, res) => {
  try {
    const lowStockItems = await Inventory.find({
      $expr: {
        $and: [
          { $gt: ['$quantity', 0] },
          { $lte: ['$quantity', '$threshold'] },
        ],
      },
      lowStockAlertSent: false,
    });

    for (const item of lowStockItems) {
      await sendLowStockAlert(item.name, item.quantity, item.threshold);
      item.lowStockAlertSent = true;
      await item.save();
    }

    res.json({ success: true, message: 'Low stock check completed', itemsAlerted: lowStockItems.length });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
