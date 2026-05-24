// src/components/Pagination.jsx
import React from 'react';

export default function Pagination({ current, total, limit = 9, searchParams, setSearchParams }) {
  // Calculate total required pages based on DB count
  const totalPages = Math.ceil(total / limit);

  // If there's only 1 page (or 0 items), hide pagination completely
  if (totalPages <= 1) return null;

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      const newParams = new URLSearchParams(searchParams);
      newParams.set('page', newPage.toString());
      setSearchParams(newParams);
      // Auto-scroll to top smoothly so the user sees the new products
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Smart sliding window to prevent UI breakage if there are 100+ pages
  const getPageNumbers = () => {
    let start = Math.max(1, current - 2);
    let end = Math.min(totalPages, start + 4);
    
    if (end - start < 4) {
      start = Math.max(1, end - 4);
    }
    
    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  };

  return (
    <div className="flex justify-end items-center gap-4 mt-8 pt-4 border-t border-gray-200">
      
      {/* Items Per Page Indicator */}
      <div className="border border-gray-300 rounded-md px-3 py-1.5 flex items-center bg-white text-sm text-gray-800">
        <span className="font-medium text-gray-500">Showing {limit} per page</span>
      </div>

      {/* Page Numbers UI */}
      <div className="flex items-center text-sm shadow-sm">
        
        {/* Previous Button */}
        <button 
          onClick={() => handlePageChange(current - 1)}
          disabled={current === 1}
          className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-l-md bg-white text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7"></path></svg>
        </button>
        
        {/* Dynamic Page Numbers */}
        {getPageNumbers().map(pageNum => (
          <button 
            key={pageNum}
            onClick={() => handlePageChange(pageNum)}
            className={`w-10 h-10 flex items-center justify-center border-y border-r border-gray-300 transition-colors cursor-pointer ${
              pageNum === current 
                ? 'bg-blue-50 text-blue-600 font-bold' 
                : 'bg-white text-gray-600 hover:bg-gray-50'
            }`}
          >
            {pageNum}
          </button>
        ))}
        
        {/* Next Button */}
        <button 
          onClick={() => handlePageChange(current + 1)}
          disabled={current === totalPages}
          className="w-10 h-10 flex items-center justify-center border-y border-r border-gray-300 rounded-r-md bg-white text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7"></path></svg>
        </button>
      </div>
    </div>
  );
}