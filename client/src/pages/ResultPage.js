import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import ResultCard from '../components/ResultCard';

const ResultsPage = () => {
  const location = useLocation();
  const { product } = location.state || {}; // Safely access state

  return (
    <div className="container mx-auto px-4">
      <header className="text-center my-8">
        <h1 className="text-4xl font-bold text-gray-800">Product Analysis</h1>
      </header>
      {product ? (
        <ResultCard product={product} />
      ) : (
        <p className="text-center">No product data available. Please go back and scan again.</p>
      )}
      <div className="text-center mt-8">
        <Link to="/" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
          Scan Another Product
        </Link>
      </div>
    </div>
  );
};

export default ResultsPage;