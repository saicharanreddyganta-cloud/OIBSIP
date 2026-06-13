import mongoose from 'mongoose';

const inventorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    enum: ['BASE', 'SAUCE', 'CHEESE', 'VEGETABLE', 'MEAT'],
    required: true,
  },
  quantity: {
    type: Number,
    required: true,
    default: 100,
  },
  price: {
    type: Number,
    required: true,
  },
  threshold: {
    type: Number,
    default: 10,
  },
  lowStockAlertSent: {
    type: Boolean,
    default: false,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

const Inventory = mongoose.model('Inventory', inventorySchema);
export default Inventory;
