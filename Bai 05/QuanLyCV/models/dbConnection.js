
const { MongoClient } = require('mongodb');
require('dotenv').config();

const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017';
const dbName = process.env.DB_NAME || 'quanlycv_db';

const client = new MongoClient(uri);
let dbInstance = null;

async function connectDB() {
  if (!dbInstance) {
    await client.connect();
    dbInstance = client.db(dbName);
    console.log(`Đã kết nối thành công tới MongoDB (Database: ${dbName})`);
  }
  return dbInstance;
}

module.exports = { connectDB };
