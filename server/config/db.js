const mongoose = require('mongoose');

const connectDB = async () => {
  // Reuse the existing connection across warm serverless invocations instead of
  // opening a new one on every request
  if (mongoose.connection.readyState >= 1) {
    return mongoose.connection;
  }

  const conn = await mongoose.connect(process.env.MONGO_URI);
  console.log(`MongoDB Connected: ${conn.connection.host}`);
  return conn;
};

module.exports = connectDB;
