require('dotenv').config();
require('express-async-errors'); // Async errors
const express = require('express');
// Connect DB
const connectDB = require('./db/connect');
// Middlewares
const notFoundMiddleware = require('./middlewares/not-found');
const errorHandlerMiddleware = require('./middlewares/error-handler');
// Routes
const productsRouter = require('./routes/products');

const app = express();

// Middlewares
app.use(express.json());

// Routes
app.get('/', (req, res) => {
  res.send('<h1>Store API</h1><a href="/api/v1/products">products route</a>');
});

// Products route
app.use('/api/v1/products', productsRouter);

// Custom middlewares
app.use(notFoundMiddleware);
app.use(errorHandlerMiddleware);

const port = process.env.PORT || 3000;

const start = async () => {
  try {
    // Connect DB
    await connectDB(process.env.MONGO_URI);
    // Listen port
    app.listen(port, console.log(`Server is listening port ${port}...`));
  } catch (error) {
    console.log(error);
  }
};

start();
