require('dotenv').config();
// Connect DB
const connectDB = require('./db/connect');
// Models
const Product = require('./models/product');
// Data
const jsonProducts = require('./products.json');

const start = async () => {
  try {
    await connectDB(process.env.MONGO_URI);
    // Delete all doc on db
    await Product.deleteMany();
    // Create docs on db
    await Product.create(jsonProducts);

    console.log('Success!!!');
    process.exit(0); // The process exited successfully
  } catch (error) {
    console.log(error);
    process.exit(1); // The process exited with an error
  }
};

start();
