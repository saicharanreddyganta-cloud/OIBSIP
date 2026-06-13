import express from 'express';
import { protect, adminOnly } from '../middleware/auth.js';
import { getInventory, getInventoryByCategory, addInventoryItem, updateInventoryItem, deleteInventoryItem, getStockStatus, checkLowStock } from '../controllers/inventoryController.js';

const router = express.Router();

router.get('/', getInventory);
router.get('/category/:category', getInventoryByCategory);
router.get('/stock/status', getStockStatus);
router.post('/check-low-stock', protect, adminOnly, checkLowStock);
router.post('/add', protect, adminOnly, addInventoryItem);
router.put('/:itemId', protect, adminOnly, updateInventoryItem);
router.delete('/:itemId', protect, adminOnly, deleteInventoryItem);

export default router;
