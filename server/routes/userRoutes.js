import express from 'express';
import { protect } from '../middleware/auth.js';
import { getAddresses, addAddress, updateAddress, deleteAddress, setDefaultAddress, getUserProfile } from '../controllers/addressController.js';

const router = express.Router();

router.use(protect);

router.get('/profile', getUserProfile);
router.get('/addresses', getAddresses);
router.post('/addresses', addAddress);
router.put('/addresses/:addressId', updateAddress);
router.delete('/addresses/:addressId', deleteAddress);
router.patch('/addresses/:addressId/default', setDefaultAddress);

export default router;
