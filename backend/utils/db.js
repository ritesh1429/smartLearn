import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config({ override: true });

const connectDB = async () => {
  const primaryUri = process.env.MONGO_URI;
  const localFallbackUri = process.env.LOCAL_MONGO_URI || 'mongodb://127.0.0.1:27017/SmartLearn';

  if (primaryUri) {
    try {
      const conn = await mongoose.connect(primaryUri, {
        serverSelectionTimeoutMS: 5000,
      });
      console.log(`✓ MongoDB Connected Securely: ${conn.connection.host}`);
      return;
    } catch (error) {
      console.warn(`⚠ Primary MONGO_URI unreachable (${error.message}). Trying local MongoDB fallback...`);
    }
  }

  try {
    const conn = await mongoose.connect(localFallbackUri, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log(`✓ MongoDB Connected (Local Fallback): ${conn.connection.host}/${conn.connection.name}`);
  } catch (fallbackError) {
    console.error(`⨯ MongoDB Connection Error: ${fallbackError.message}`);
    process.exit(1);
  }
};

export default connectDB;
