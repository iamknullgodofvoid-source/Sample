import mongoose from 'mongoose'; 

const connectDB = async () => {
  try {
    // console.log('Attempting to connect to MongoDB...');
    // console.log('URI:', process.env.MONGO_URI?.substring(0, 50) + '...');
    
    const conn = await mongoose.connect(process.env.MONGO_URI);

    // console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    console.error('Please ensure:');
    console.error('1. Your IP is whitelisted in MongoDB Atlas');
    console.error('2. The connection string is correct');
    console.error('3. You have network connectivity');
    // Don't exit - keep server running for testing
  }
};

export default connectDB;



// 9 feb 2310990939
