import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Scanner from '../components/Scanner';
import productService from '../services/productService';

const HomePage = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleScan = async (upc) => {
    setLoading(true);
    setError('');
    
    try {
      const product = await productService.getProduct(upc);
      navigate('/results/' + upc, { state: { product } });
    } catch (err) {
      setError('Product not found. Please check the UPC and try again.');
      console.error('Error fetching product:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            Know Your Food
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Scan any product barcode to get instant health grade and nutritional insights
          </p>
        </header>

        <div className="max-w-2xl mx-auto">
          <Scanner onScan={handleScan} />
          
          {loading && (
            <div className="text-center mt-6">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
              <p className="mt-2 text-gray-600">Analyzing product...</p>
            </div>
          )}

          {error && (
            <div className="mt-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-md">
              {error}
            </div>
          )}

          <div className="mt-12 text-center">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">How it works</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="text-4xl mb-4">📱</div>
                <h3 className="font-semibold text-lg mb-2">Scan Barcode</h3>
                <p className="text-gray-600">Enter the UPC barcode from any food product</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="text-4xl mb-4">🔍</div>
                <h3 className="font-semibold text-lg mb-2">Get Analysis</h3>
                <p className="text-gray-600">Our AI analyzes ingredients and nutrition facts</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="text-4xl mb-4">⭐</div>
                <h3 className="font-semibold text-lg mb-2">Health Grade</h3>
                <p className="text-gray-600">Receive an instant health grade from A to E</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;