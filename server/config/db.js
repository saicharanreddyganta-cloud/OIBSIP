import mongoose from 'mongoose';

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected:', conn.connection.host);
    return conn;
  } catch (error) {
    console.error('MongoDB Connection Error:', error.message);
    console.log('Continuing without database connection. Please configure a valid MongoDB URI in .env');
    // Don't exit, allow server to run for testing
  }
};
