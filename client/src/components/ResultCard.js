import React from 'react';

// Helper to determine the color based on the grade
const getGradeColor = (grade) => {
  switch (grade) {
    case 'A': return 'bg-green-500';
    case 'B': return 'bg-lime-500';
    case 'C': return 'bg-yellow-400';
    case 'D': return 'bg-orange-500';
    case 'E': return 'bg-red-600';
    default: return 'bg-gray-400';
  }
};

const ResultCard = ({ product }) => {
  if (!product) {
    return null;
  }

  const gradeColor = getGradeColor(product.health_grade);

  return (
    <div className="max-w-lg mx-auto mt-10 bg-white rounded-xl shadow-lg overflow-hidden">
      <div className="md:flex">
        <div className="md:flex-shrink-0">
          <img 
            className="h-48 w-full object-cover md:h-full md:w-48" 
            src={product.image_url || 'https://via.placeholder.com/150'} 
            alt={product.name} 
          />
        </div>
        <div className="p-8">
          <div className="uppercase tracking-wide text-sm text-indigo-500 font-semibold">{product.brand}</div>
          <h1 className="block mt-1 text-lg leading-tight font-medium text-black">{product.name}</h1>
          <div className="mt-4 flex items-center">
            <span className="text-gray-600 mr-2">Health Grade:</span>
            <div className={`w-16 h-16 rounded-full ${gradeColor} flex items-center justify-center`}>
              <span className="text-white text-4xl font-bold">{product.health_grade}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultCard;