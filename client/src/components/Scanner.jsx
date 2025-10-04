import React, { useState } from 'react';

const Scanner = ({ onScan }) => {
  const [upc, setUpc] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (upc.trim()) {
      onScan(upc);
      setUpc('');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-center text-gray-800 mb-4">
        Enter Product Barcode (UPC)
      </h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={upc}
          onChange={(e) => setUpc(e.target.value)}
          placeholder="e.g., 049000042566"
          className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
        />
        <button
          type="submit"
          className="w-full mt-4 bg-green-600 text-white font-bold py-2 px-4 rounded-md hover:bg-green-700 transition duration-300"
        >
          Get Health Grade
        </button>
      </form>
    </div>
  );
};

export default Scanner;