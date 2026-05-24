// src/components/DealsSection.jsx
import React from 'react';
import { Link } from 'react-router-dom';

export default function DealsSection({ dealsData }) {
  // Fallback in case the array is empty while loading
  if (!dealsData || dealsData.length === 0) return null;

  return (
    <div className="bg-white border border-gray-200 rounded-lg flex flex-col md:flex-row overflow-hidden">
      {/* Header/Timer block (Unchanged from your original code) */}
      <div className="p-4 md:p-6 md:w-64 border-b md:border-b-0 md:border-r border-gray-200 flex flex-row md:flex-col justify-between md:justify-start items-center md:items-start shrink-0">
        <div>
          <h3 className="font-bold text-gray-800 text-lg md:text-xl">Deals and offers</h3>
          <p className="text-gray-500 text-sm">Hygiene equipments</p>
        </div>
        <div className="flex gap-1.5 md:gap-2 mt-0 md:mt-4">
          <div className="hidden md:block bg-gray-400 md:bg-gray-600 text-white p-1.5 md:p-2 rounded text-center min-w-[40px] md:min-w-[48px]">
             <div className="font-bold text-sm md:text-base">04</div>
             <div className="text-[10px] md:text-xs">Days</div>
          </div>
          <div className="bg-gray-400 md:bg-gray-600 text-white p-1.5 md:p-2 rounded text-center min-w-[40px] md:min-w-[48px]">
             <div className="font-bold text-sm md:text-base">13</div>
             <div className="text-[10px] md:text-xs">Hour</div>
          </div>
          <div className="bg-gray-400 md:bg-gray-600 text-white p-1.5 md:p-2 rounded text-center min-w-[40px] md:min-w-[48px]">
             <div className="font-bold text-sm md:text-base">34</div>
             <div className="text-[10px] md:text-xs">Min</div>
          </div>
          <div className="bg-gray-400 md:bg-gray-600 text-white p-1.5 md:p-2 rounded text-center min-w-[40px] md:min-w-[48px]">
             <div className="font-bold text-sm md:text-base">56</div>
             <div className="text-[10px] md:text-xs">Sec</div>
          </div>
        </div>
      </div>

      {/* Dynamic Products Scroll/Grid */}
      <div className="flex overflow-x-auto md:grid md:grid-cols-5 flex-1 divide-x divide-gray-200 hide-scrollbar">
        {dealsData.map((deal) => (
          // Make the deal clickable to go to its specific detail page
          <Link to={`/product/${deal._id}`} key={deal._id} className="min-w-[140px] p-4 flex flex-col items-center text-center hover:bg-gray-50 transition-colors">
            <div className="w-24 h-24 bg-white flex items-center justify-center mb-3">
              <img 
                src={deal.images[0]} 
                alt={deal.name} 
                className="max-w-full max-h-full object-contain"
              />
            </div>
            <p className="text-sm text-gray-800 line-clamp-1">{deal.name}</p>
            {/* Hardcoded a mock 25% discount tag just to maintain the UI design */}
            <span className="mt-2 px-3 py-1 bg-red-100 text-red-500 text-xs font-bold rounded-full">-25%</span>
          </Link>
        ))}
      </div>
    </div>
  );
}