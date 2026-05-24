import React from 'react';

export default function Pagination() {
  return (
    <div className="flex justify-end items-center gap-4 mt-6">
      
      {/* Items Per Page Dropdown */}
      <div className="border border-gray-300 rounded-md px-3 py-1.5 flex items-center bg-white text-sm text-gray-800 cursor-pointer hover:border-gray-400">
        <span className="mr-4">Show 10</span>
        <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
      </div>

      {/* Page Numbers */}
      <div className="flex items-center text-sm">
        {/* Previous Button */}
        <button className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-l-md bg-white text-gray-500 hover:bg-gray-50 disabled:opacity-50">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7"></path></svg>
        </button>
        
        {/* Active Page */}
        <button className="w-10 h-10 flex items-center justify-center border-y border-r border-gray-300 bg-gray-100 text-gray-800 font-medium">
          1
        </button>
        
        {/* Inactive Pages */}
        <button className="w-10 h-10 flex items-center justify-center border-y border-r border-gray-300 bg-white text-gray-600 hover:bg-gray-50">
          2
        </button>
        <button className="w-10 h-10 flex items-center justify-center border-y border-r border-gray-300 bg-white text-gray-600 hover:bg-gray-50">
          3
        </button>
        
        {/* Next Button */}
        <button className="w-10 h-10 flex items-center justify-center border-y border-r border-gray-300 rounded-r-md bg-white text-gray-500 hover:bg-gray-50">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7"></path></svg>
        </button>
      </div>
    </div>
  );
}