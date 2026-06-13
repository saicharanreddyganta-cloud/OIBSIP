import mongoose from 'mongoose';

const orderItemSchema = new mongoose.Schema({
  pizzaName: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    required: true,
  },
  base: {
    name: String,
    price: Number,
  },
  sauce: {
    name: String,
    price: Number,
  },
  cheese: {
    name: String,
    price: Number,
  },
  veggies: [
    {
      name: String,
      price: Number,
    },
  ],
  meat: [
    {
      name: String,
      price: Number,
    },
  ],
  quantity: {
    type: Number,
    required: true,
    default: 1,
  },
  price: {
    type: Number,
    required: true,
  },
});

const deliveryAddressSchema = new mongoose.Schema({
  fullName: String,
  phoneNumber: String,
  houseNo: String,
  street: String,
  area: String,
  city: String,
  state: String,
  country: String,
  pincode: String,
  landmark: String,
});

const paymentSchema = new mongoose.Schema({
  razorpayOrderId: String,
  razorpayPaymentId: String,
  razorpaySignature: String,
  status: {
    type: String,
    enum: ['PENDING', 'COMPLETED', 'FAILED'],
    default: 'PENDING',
  },
});

const orderSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  items: [orderItemSchema],
  deliveryAddress: deliveryAddressSchema,
  payment: paymentSchema,
  totalAmount: {
    type: Number,
    required: true,
  },
  orderStatus: {
    type: String,
    enum: ['Order Received', 'In Kitchen', 'Sent For Delivery', 'Delivered', 'Cancelled'],
    default: 'Order Received',
  },
  deliveryTime: Date,
  notes: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

const Order = mongoose.model('Order', orderSchema);
export default Order;
