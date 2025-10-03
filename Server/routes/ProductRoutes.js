const express = require('express');
const router = express.Router();
const { getProductByUpc } = require('../controllers/productController');

// Defines the single API endpoint: GET /api/products/:upc
router.get('/:upc', getProductByUpc);

module.exports = router;