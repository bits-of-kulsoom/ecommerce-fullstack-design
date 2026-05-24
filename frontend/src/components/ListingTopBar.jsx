// src/components/ListingTopBar.jsx
import React from 'react';

export default function ListingTopBar({ 
  viewMode, 
  setViewMode, 
  totalCount, 
  activeFilters, 
  onRemoveFilter,
  currentCategory
}) {
  
  // Mobile horizontal track options mirroring your DB categories enum
  const mobileCategories = [
    { name: 'All Products', value: '' },
    { name: 'Tech & Gadgets', value: 'tech' },
    { name: 'Furniture', value: 'furniture' },
    { name: 'Clothing', value: 'clothing' },
    { name: 'Cosmetics', value: 'cosmetics' }
  ];

  // Helper trigger to switch categories quickly via state adjustments
  const handleMobileCategoryClick = (catValue) => {
    // If you pass a state modifier down, call it here. E.g., via rewriting searchParams:
    const params = new URLSearchParams(window.location.search);
    if (catValue) {
      params.set('category', catValue);
    } else {
      params.delete('category');
    }
    params.set('page', '1');
    window.location.search = params.toString();
  };

  const handleClearAll = () => {
    // Fire all removal sequences back-to-back
    activeFilters.forEach(filter => onRemoveFilter(filter));
  };

  return (
    <div className="flex flex-col mb-4">
      
      {/* ==========================================
          RESPONSIVE MOBILE DISPLAY TOP BAR (md:hidden)
          ========================================== */}
      <div className="md:hidden flex flex-col space-y-3 mb-2">
        {/* Horizontal Category Swiper Strip */}
        <div className="flex overflow-x-auto gap-2 hide-scrollbar pb-1">
          {mobileCategories.map((cat, idx) => {
            const isSelected = (currentCategory || '') === cat.value;
            return (
              <button 
                key={idx} 
                onClick={() => handleMobileCategoryClick(cat.value)}
                className={`px-4 py-1.5 rounded text-sm font-medium whitespace-nowrap transition cursor-pointer ${
                  isSelected 
                    ? 'bg-blue-50 text-blue-600 border border-blue-200' 
                    : 'bg-gray-100 text-gray-600 border border-transparent hover:bg-gray-200'
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>

        {/* Core Controls Layer */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex gap-2 flex-1">
            <div className="flex-1 border border-gray-300 rounded px-3 py-1.5 flex items-center justify-between bg-white text-sm text-gray-800 shadow-sm select-none">
              <span>Items: <span className="font-bold">{totalCount}</span></span>
            </div>
            <button 
              onClick={handleClearAll}
              disabled={activeFilters.length === 0}
              className="flex-1 border border-gray-300 rounded px-3 py-1.5 flex items-center justify-center bg-white text-sm text-gray-800 shadow-sm font-medium disabled:opacity-40 cursor-pointer active:bg-gray-50 transition"
            >
              Clear Filters ({activeFilters.length})
            </button>
          </div>
          
          {/* Mobile Display Mode Adjustments */}
          <div className="flex items-center border border-gray-300 rounded overflow-hidden bg-white shrink-0 shadow-sm">
            <button 
              onClick={() => setViewMode('grid')} 
              className={`p-1.5 transition-colors cursor-pointer ${viewMode === 'grid' ? 'bg-gray-100 text-blue-600' : 'text-gray-400 hover:text-gray-600'}`}
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M4 4h6v6H4V4zm10 0h6v6h-6V4zM4 14h6v6H4v-6zm10 0h6v6h-6v-6z"></path></svg>
            </button>
            <div className="w-px h-5 bg-gray-300"></div>
            <button 
              onClick={() => setViewMode('list')} 
              className={`p-1.5 transition-colors cursor-pointer ${viewMode === 'list' ? 'bg-gray-100 text-blue-600' : 'text-gray-400 hover:text-gray-600'}`}
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M4 6h16v2H4V6zm0 5h16v2H4v-2zm0 5h16v2H4v-2z"></path></svg>
            </button>
          </div>
        </div>

        {/* Dynamic Mobile Filter Badges */}
        {activeFilters.length > 0 && (
          <div className="flex overflow-x-auto gap-2 hide-scrollbar pt-1 animate-fadeIn">
            {activeFilters.map((filter, idx) => (
              <div key={idx} className="flex items-center gap-1 border border-blue-200 text-blue-700 bg-blue-50/60 px-2.5 py-1 rounded text-xs font-semibold whitespace-nowrap shadow-sm capitalize">
                <span>{filter.value}</span>
                <button 
                  onClick={() => onRemoveFilter(filter)}
                  className="text-blue-400 hover:text-blue-800 focus:outline-none ml-1 font-bold text-sm cursor-pointer"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ==========================================
          DESKTOP HIGH-FIDELITY VIEW BLOCK (hidden md:flex)
          ========================================== */}
      <div className="hidden md:flex bg-white border border-gray-200 rounded-lg p-4 flex-col space-y-3 shadow-sm">
        <div className="flex items-center justify-between gap-3">
          <div className="text-gray-800 text-sm font-medium">
            Available Parameters: <span className="font-bold text-blue-600">{totalCount.toLocaleString()}</span> products found inside <span className="font-bold text-gray-900 capitalize">{currentCategory || 'Global Directory'}</span>
          </div>

          <div className="flex items-center gap-4">
            {/* Native Layout Options */}
            <div className="flex items-center border border-gray-200 rounded overflow-hidden bg-gray-50 shadow-sm">
               <button 
                 onClick={() => setViewMode('grid')} 
                 className={`px-3 py-1.5 transition text-xs font-semibold flex items-center gap-1 cursor-pointer ${viewMode === 'grid' ? 'bg-white text-blue-600 font-bold shadow-xs' : 'text-gray-500 hover:bg-gray-100'}`}
               >
                 <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M4 4h6v6H4V4zm10 0h6v6h-6V4zM4 14h6v6H4v-6zm10 0h6v6h-6v-6z"></path></svg>
                 Grid
               </button>
               <div className="w-px h-5 bg-gray-200"></div>
               <button 
                 onClick={() => setViewMode('list')} 
                 className={`px-3 py-1.5 transition text-xs font-semibold flex items-center gap-1 cursor-pointer ${viewMode === 'list' ? 'bg-white text-blue-600 font-bold shadow-xs' : 'text-gray-500 hover:bg-gray-100'}`}
               >
                 <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M4 6h16v2H4V6zm0 5h16v2H4v-2zm0 5h16v2H4v-2z"></path></svg>
                 List
               </button>
            </div>
          </div>
        </div>

        {/* Dynamic Desktop Active Filter Badges */}
        {activeFilters.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-gray-100 animate-fadeIn">
            <span className="text-xs text-gray-400 font-bold uppercase tracking-wider mr-1">Active Parameters:</span>
            {activeFilters.map((filter, idx) => (
              <div key={idx} className="flex items-center gap-1.5 border border-blue-100 text-blue-700 bg-blue-50 px-2.5 py-1 rounded text-xs font-semibold shadow-sm capitalize">
                <span>{filter.value}</span>
                <button 
                  onClick={() => onRemoveFilter(filter)}
                  className="text-blue-400 hover:text-blue-800 font-bold text-sm cursor-pointer ml-0.5"
                >
                  ×
                </button>
              </div>
            ))}
            <button 
              onClick={handleClearAll}
              className="text-red-500 text-xs font-bold ml-2 hover:text-red-700 transition cursor-pointer hover:underline"
            >
              Clear All Filters
            </button>
          </div>
        )}
      </div>

    </div>
  );
}