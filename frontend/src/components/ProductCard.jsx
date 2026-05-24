import React from 'react';

export default function ProductCard({ product, viewMode }) {
  // -----------------------------------------
  // 1. LIST VIEW LAYOUT (Horizontal)
  // -----------------------------------------
  if (viewMode === 'list') {
    return (
      <div className="flex flex-col sm:flex-row bg-white border border-gray-200 rounded-lg p-4 sm:p-5 gap-6 hover:shadow-md transition-shadow relative">
         {/* Top-Right Heart Button */}
         <button className="absolute top-4 right-4 text-blue-500 hover:text-blue-700 bg-blue-50 border border-blue-100 p-1.5 rounded-md transition-colors">
           <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
         </button>
         
         {/* Left Side: Fixed Image Container */}
         <div className="w-full sm:w-52 h-52 shrink-0 flex items-center justify-center p-2">
            <img src={product.img} alt={product.title} className="max-w-full max-h-full object-contain" />
         </div>

         {/* Right Side: Flexible Content Area */}
         <div className="flex-1 flex flex-col justify-center pr-8">
            <h3 className="font-medium text-gray-900 text-lg mb-2">{product.title}</h3>
            
            <div className="flex items-baseline gap-2 mb-2">
              <span className="font-bold text-gray-900 text-xl">{product.price}</span>
              {product.oldPrice && <span className="text-gray-400 line-through text-sm">{product.oldPrice}</span>}
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:gap-3 mt-1 text-sm">
               <div className="flex text-orange-400">
                 ★★★★<span className="text-gray-300">★</span>
               </div>
               <span className="text-orange-400 font-medium">{product.rating}</span>
               <span className="text-gray-400 hidden sm:inline">•</span>
               <span className="text-gray-400">{product.orders} orders</span>
               <span className="text-gray-400 hidden sm:inline">•</span>
               <span className="text-green-500 font-medium">Free Shipping</span>
            </div>

            <p className="text-gray-500 text-sm mt-4 line-clamp-2 leading-relaxed">
              {product.description}
            </p>
            
            <a href="#" className="text-blue-600 font-medium text-sm mt-4 hover:underline w-max">
              View details
            </a>
         </div>
      </div>
    );
  }

  // -----------------------------------------
  // 2. GRID VIEW LAYOUT (Vertical)
  // -----------------------------------------
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-3 sm:p-4 flex flex-col hover:shadow-md transition-shadow relative h-full">
      {/* Top-Right Heart Button */}
      <button className="absolute top-3 right-3 sm:top-4 sm:right-4 text-blue-500 hover:text-blue-700 bg-white border border-blue-100 shadow-sm p-1.5 rounded-md transition-colors z-10">
         <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
      </button>

      {/* Top Section: Square Image */}
      <div className="w-full aspect-square flex items-center justify-center p-2 mb-4 bg-transparent rounded-md">
        <img src={product.img} alt={product.title} className="max-w-full max-h-full object-contain mix-blend-multiply" />
      </div>

      {/* Bottom Section: Content (Pushed to bottom naturally via mt-auto) */}
      <div className="flex flex-col mt-auto border-t border-gray-100 pt-3">
        
        {/* Price Row */}
        <div className="flex items-baseline gap-2 mb-1">
          <span className="font-bold text-gray-900 text-lg">{product.price}</span>
          {product.oldPrice && <span className="text-gray-400 line-through text-xs sm:text-sm">{product.oldPrice}</span>}
        </div>

        {/* Rating Row */}
        <div className="flex items-center gap-2 text-xs mb-2">
           <div className="flex text-orange-400 text-[10px] sm:text-xs">
             ★★★★<span className="text-gray-300">★</span>
           </div>
           <span className="text-orange-400 font-medium">{product.rating}</span>
        </div>

        {/* Title */}
        <p className="text-sm sm:text-base text-gray-700 line-clamp-2 leading-snug">
          {product.title}
        </p>
      </div>
    </div>
  );
}