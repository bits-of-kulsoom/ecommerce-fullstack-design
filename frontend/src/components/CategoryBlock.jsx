// src/components/CategoryBlock.jsx
import React from 'react';
import { Link } from 'react-router-dom';

export default function CategoryBlock({ title, bannerBg, items }) {
  if (!items || items.length === 0) return null;

  return (
    <div className="bg-white border border-gray-200 rounded-lg flex flex-col md:flex-row overflow-hidden">
      
      {/* Mobile Title */}
      <div className="md:hidden p-4 font-bold text-gray-800 text-lg border-b border-gray-100">
        {title}
      </div>
      
      {/* Desktop Sidebar Ad (Exactly matching your image's left banner) */}
      <div 
        className="hidden md:flex md:w-[260px] lg:w-[280px] p-6 flex-col relative overflow-hidden bg-cover bg-center bg-no-repeat shrink-0"
        style={{ backgroundImage: `url(${bannerBg})` }}
      >
        <h3 className="font-bold text-gray-900 text-xl lg:text-2xl z-10 w-3/4 leading-snug">
          {title}
        </h3>
        <div className="mt-6">
          <button className="bg-white text-gray-900 px-4 py-2 rounded shadow-sm text-sm font-medium hover:bg-gray-50 transition-colors cursor-pointer">
            Source now
          </button>
        </div>
      </div>

      {/* Strict 4x2 Grid Layout for Desktop | Horizontal scroll for Mobile */}
      <div className="flex overflow-x-auto md:grid md:grid-cols-3 lg:grid-cols-4 md:flex-1 hide-scrollbar bg-white">
         {items.map((item) => (
            <Link 
              to={`/product/${item._id}`}
              key={item._id} 
              // Enforce fixed heights. border-b and border-r create the internal grid lines.
              className="relative p-4 min-w-[160px] md:min-w-0 h-[130px] border-b border-r border-gray-200 block group hover:shadow-sm transition-shadow shrink-0"
            >
               {/* Left side text container */}
               <div className="relative z-10 w-[65%] flex flex-col">
                 <p 
                   className="text-[14px] md:text-[15px] text-gray-800 font-medium line-clamp-2 leading-tight group-hover:text-blue-600 transition-colors mb-2" 
                   title={item.name}
                 >
                   {item.name}
                 </p>
                 
                 {/* Exact formatting from your mockup: "From \n USD XX" */}
                 <div className="text-[11px] md:text-xs text-gray-400 leading-tight">
                   <p>From</p>
                   <p>USD {Math.floor(item.price)}</p>
                 </div>
               </div>
               
               {/* Image pinned to the bottom-right exactly like the mockup */}
               <div className="absolute bottom-2 right-2 w-16 h-16 md:w-20 md:h-20 flex items-center justify-center">
                 <img 
                   src={item.images[0]} 
                   alt={item.name} 
                   className="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-300 mix-blend-multiply"
                 />
               </div>
            </Link>
         ))}
      </div>
      
      {/* Mobile Footer Link Button */}
      <div className="md:hidden px-4 py-3 text-blue-600 font-medium text-sm flex items-center gap-2 cursor-pointer w-full border-t border-gray-100 bg-gray-50 active:bg-gray-100">
        <span>Source now</span> 
        <svg className="w-4 h-4 mt-0.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
        </svg>
      </div>
    </div>
  );
}