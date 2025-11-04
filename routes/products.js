const express = require('express');
// Controllers
const {
  getAllProducts,
  getAllProductsStatic,
} = require('../controllers/products');

const router = express.Router();

router.route('/').get(getAllProducts);
router.route('/static').get(getAllProductsStatic);

module.exports = router;
