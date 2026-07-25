const dns = require("dns");
const mongoose = require("mongoose");
const { MONGO_URI, MONGO_DB_NAME} = require("./secrets");

dns.setServers(["8.8.8.8", "8.8.4.4"]);
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(MONGO_URI, {
      dbName: MONGO_DB_NAME,
    });

    console.log(`✅ MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
