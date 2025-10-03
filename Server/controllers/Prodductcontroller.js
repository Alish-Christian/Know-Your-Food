const axios = require('axios');
const Product = require('../models/Product');
const { calculateHealthGrade } = require('../utils/scoreCalculator');

const getProductByUpc = async (req, res) => {
  const { upc } = req.params;

  try {
    // 1. Check our internal database (cache) first
    let product = await Product.findOne({ upc });

    if (product) {
      console.log('Product found in cache.');
      return res.status(200).json(product);
    }

    // 2. If not found, call Open Food Facts API
    console.log('Product not in cache. Calling Open Food Facts API...');
    const offResponse = await axios.get(`https://world.openfoodfacts.org/api/v2/product/${upc}.json`);

    if (offResponse.data.status === 0 || !offResponse.data.product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    const offProduct = offResponse.data.product;
    const ingredients = offProduct.ingredients_text ? offProduct.ingredients_text.split(',').map(i => i.trim()) : [];

    // 3. Call our score calculator
    const { health_grade, flagged_substances } = await calculateHealthGrade(ingredients);

    // 4. Save the new product to our database to cache it
    const newProduct = new Product({
      upc: offProduct.code,
      name: offProduct.product_name || 'Name not available',
      brand: offProduct.brands || 'Brand not available',
      image_url: offProduct.image_url || '',
      ingredients: ingredients,
      health_grade,
      flagged_substances,
    });

    await newProduct.save();
    console.log('New product saved to cache.');

    // 5. Send the final product data as JSON response
    res.status(201).json(newProduct);

  } catch (error) {
    console.error('Error fetching product data:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getProductByUpc };