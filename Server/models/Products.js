const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  upc: {
    type: String,
    required: true,
    unique: true,
  },
  name: {
    type: String,
    required: true,
  },
  brand: {
    type: String,
  },
  image_url: {
    type: String,
  },
  ingredients: [{
    type: String
  }],
  // The final calculated grade
  health_grade: {
    type: String,
    required: true,
    enum: ['A', 'B', 'C', 'D', 'E'],
  },
  // List of flagged substances found in this product
  flagged_substances: [{
    name: String,
    impact: String,
  }],
}, {
  timestamps: true // Adds createdAt and updatedAt timestamps
});

const Product = mongoose.model('Product', productSchema);
module.exports = Product;