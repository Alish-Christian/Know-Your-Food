import axios from 'axios';
// client/src/services/productService.js

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api/products/';

/**
 * Fetches product data from our backend API by its UPC.
 * @param {string} upc - The UPC barcode of the product.
 * @returns {Promise<Object>} The product data.
 */
const getProduct = async (upc) => {
  try {
    const response = await axios.get(API_URL + upc);
    return response.data;
  } catch (error) {
    // It's good practice to throw the error so the component can handle it
    console.error("Error fetching product from service:", error);
    throw error;
  }
};

export default {
  getProduct,
};