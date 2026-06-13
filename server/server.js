import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { createServer } from 'http';
import { Server as SocketServer } from 'socket.io';
import cron from 'node-cron';
import { connectDB } from './config/db.js';
import { errorHandler } from './middleware/auth.js';
import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import inventoryRoutes from './routes/inventoryRoutes.js';
import Inventory from './models/Inventory.js';
import { sendLowStockAlert } from './services/emailService.js';

dotenv.config();

const app = express();
const httpServer = createServer(app);
const io = new SocketServer(httpServer, {
  cors: {
    origin: process.env.CLIENT_URL,
    credentials: true,
  },
});

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
await connectDB();

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/inventory', inventoryRoutes);

app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'Server is running' });
});

// Socket.io for real-time updates
io.on('connection', (socket) => {
  console.log('New user connected:', socket.id);

  socket.on('join-order-room', (orderId) => {
    socket.join(`order-${orderId}`);
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

// Export io for use in controllers
export { io };

// Error handling
app.use(errorHandler);

// Cron job for low stock alerts (every 6 hours)
cron.schedule('0 */6 * * *', async () => {
  try {
    console.log('Running low stock check...');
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

    // Reset alert flag daily for continuous monitoring
    const allLowStock = await Inventory.updateMany(
      {
        $expr: {
          $and: [
            { $gt: ['$quantity', 0] },
            { $lte: ['$quantity', '$threshold'] },
          ],
        },
      },
      { lowStockAlertSent: false }
    );

    console.log('Low stock check completed');
  } catch (error) {
    console.error('Cron job error:', error);
  }
});

const PORT = process.env.PORT || 5000;

httpServer.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

export default app;
