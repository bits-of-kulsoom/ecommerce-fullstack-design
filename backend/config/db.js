// config/db.js
import mongoose from 'mongoose';
 
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`mongodb connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`database connection error: ${error.message}`);
    console.log(error)
    process.exit(1); // crash the process if connection fails
  }
};

export default connectDB;