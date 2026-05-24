// src/components/ProductCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';

// -------------------------------------------------------------
// STANDALONE DYNAMIC STAR GENERATOR
// -------------------------------------------------------------
const renderStars = (rating = 0) => {
  const normalizedRating = rating > 5 ? rating / 2 : rating;

  return (
    <div className="flex text-orange-400 text-[10px] sm:text-xs">
      {[...Array(5)].map((_, index) => {
        const starValue = index + 1;
        
        return (
          <span key={index}>
            {starValue <= Math.round(normalizedRating) ? (
              '★' 
            ) : (
              <span className="text-gray-300">★</span> 
            )}
          </span>
        );
      })}
    </div>
  );
};

export default function ProductCard({ product, viewMode }) {
  const displayImage = product.images && product.images.length > 0 
    ? product.images[0] 
    : 'https://via.placeholder.com/200';

  const formattedPrice = typeof product.price === 'number' 
    ? `$${product.price.toFixed(2)}` 
    : product.price;

  // -----------------------------------------
  // 1. LIST VIEW LAYOUT (Horizontal)
  // -----------------------------------------
  if (viewMode === 'list') {
    return (
      <div className="flex flex-col sm:flex-row bg-white border border-gray-200 rounded-lg p-4 sm:p-5 gap-6 hover:shadow-md transition-shadow relative group">
         <button className="absolute top-4 right-4 text-blue-500 hover:text-blue-700 bg-blue-50 border border-blue-100 p-1.5 rounded-md transition-colors cursor-pointer z-10">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
         </button>
         
         {/* FIX: WRAPPED IMAGE IN ROUTER LINK */}
         <Link to={`/product/${product._id}`} className="w-full sm:w-52 h-52 shrink-0 flex items-center justify-center p-2 cursor-pointer block overflow-hidden rounded-md">
            <img src={displayImage} alt={product.name} className="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-300" />
         </Link>

         <div className="flex-1 flex flex-col justify-center pr-8">
            <h3 className="font-medium text-gray-900 text-lg mb-2 hover:text-blue-600 transition-colors">
              <Link to={`/product/${product._id}`}>{product.name}</Link>
            </h3>
            
            <div className="flex items-baseline gap-2 mb-2">
              <span className="font-bold text-gray-900 text-xl">{formattedPrice}</span>
              {product.oldPrice && <span className="text-gray-400 line-through text-sm">{product.oldPrice}</span>}
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:gap-3 mt-1 text-sm">
               {renderStars(product.rating)}
               <span className="text-orange-400 font-medium">{product.rating || '0.0'}</span>
               <span className="text-gray-400 hidden sm:inline">•</span>
               <span className="text-gray-400">{product.soldCount || 0} orders</span>
               <span className="text-gray-400 hidden sm:inline">•</span>
               {product.freeShipping && <span className="text-green-500 font-medium">Free Shipping</span>}
            </div>

            <p className="text-gray-500 text-sm mt-4 line-clamp-2 leading-relaxed">
              {product.description}
            </p>
            
            <Link to={`/product/${product._id}`} className="text-blue-600 font-medium text-sm mt-4 hover:underline w-max">
              View details
            </Link>
         </div>
      </div>
    );
  }

  // -----------------------------------------
  // 2. GRID VIEW LAYOUT (Vertical Default)
  // -----------------------------------------
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-3 sm:p-4 flex flex-col hover:shadow-md transition-shadow relative h-full group">
      <button className="absolute top-3 right-3 sm:top-4 sm:right-4 text-blue-500 hover:text-blue-700 bg-white border border-blue-100 shadow-sm p-1.5 rounded-md transition-colors z-10 cursor-pointer">
         <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
      </button>

      {/* FIX: WRAPPED IMAGE IN ROUTER LINK */}
      <Link to={`/product/${product._id}`} className="w-full aspect-square flex items-center justify-center p-2 mb-4 bg-transparent rounded-md cursor-pointer block overflow-hidden">
        <img src={displayImage} alt={product.name} className="max-w-full max-h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-300" />
      </Link>

      <div className="flex flex-col mt-auto border-t border-gray-100 pt-3">
        <div className="flex items-baseline gap-2 mb-1">
          <span className="font-bold text-gray-900 text-lg">{formattedPrice}</span>
          {product.oldPrice && <span className="text-gray-400 line-through text-xs sm:text-sm">{product.oldPrice}</span>}
        </div>

        <div className="flex items-center gap-2 text-xs mb-2">
           {renderStars(product.rating)}
           <span className="text-orange-400 font-medium">{product.rating || '0.0'}</span>
           {product.soldCount > 0 && <span className="text-gray-400">({product.soldCount} sold)</span>}
        </div>

        <p className="text-sm sm:text-base text-gray-700 line-clamp-2 leading-snug hover:text-blue-600 transition-colors cursor-pointer">
          <Link to={`/product/${product._id}`}>{product.name}</Link>
        </p>
      </div>
    </div>
  );
}