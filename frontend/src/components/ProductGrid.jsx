// src/components/ProductGrid.jsx
import React from 'react';
import { Link } from 'react-router-dom';

export default function ProductGrid({ recommendedItems }) {
  if (!recommendedItems || recommendedItems.length === 0) return null;

  return (
    <div className="space-y-4 pt-4">
      <h3 className="font-semibold text-gray-900 text-lg md:text-xl tracking-tight px-1 md:px-0">
        Recommended items
      </h3>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4">
        {recommendedItems.map((product) => (
          <Link 
            to={`/product/${product._id}`} 
            key={product._id} 
            className="bg-white border border-gray-200 rounded-lg p-3 md:p-4 flex flex-col justify-between cursor-pointer hover:shadow-md transition-shadow duration-200"
          >
            <div className="w-full aspect-square bg-white flex items-center justify-center p-2 mb-3 rounded-md overflow-hidden">
              <img 
                src={product.images[0]} 
                alt={product.name} 
                className="max-w-full max-h-full object-contain mix-blend-multiply"
              />
            </div>

            <div className="space-y-1">
              <p className="font-medium text-gray-900 text-sm md:text-base">
                ${product.price.toFixed(2)}
              </p>
              <p className="text-xs md:text-sm text-gray-400 font-normal leading-normal line-clamp-2 min-h-10">
                {product.name}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}