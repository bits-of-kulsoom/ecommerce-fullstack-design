import React from 'react';

export default function ListingTopBar({ viewMode, setViewMode }) {
  // Desktop filters
  const activeFiltersDesktop = ['Samsung', 'Apple', 'Poco', 'Metallic', '4 star', '3 star'];
  
  // Mobile specific mock data
  const mobileCategories = ['Tablets', 'Phones', 'Ipads', 'Ipod', 'Jackets'];
  const activeFiltersMobile = ['Huawei', 'Apple', '64GB'];

  return (
    <div className="flex flex-col mb-4">
      
      {/* ==========================================
          MOBILE ONLY TOP BAR
          ========================================== */}
      <div className="md:hidden flex flex-col space-y-3 mb-2">
         {/* Category Tabs */}
         <div className="flex overflow-x-auto gap-2 hide-scrollbar pb-1">
           {mobileCategories.map((cat, idx) => (
             <button key={idx} className={`px-4 py-1.5 rounded text-sm whitespace-nowrap ${idx === 0 ? 'bg-blue-50 text-blue-600 border border-blue-200' : 'bg-gray-100 text-gray-600 border border-transparent'}`}>
               {cat}
             </button>
           ))}
         </div>

         {/* Controls Row: Sort, Filter, Toggles */}
         <div className="flex items-center justify-between gap-2">
           <div className="flex gap-2 flex-1">
             <button className="flex-1 border border-gray-300 rounded px-3 py-1.5 flex items-center justify-between bg-white text-sm text-gray-800 shadow-sm">
               <span>Sort: Newest</span>
               <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12"></path></svg>
             </button>
             <button className="flex-1 border border-gray-300 rounded px-3 py-1.5 flex items-center justify-between bg-white text-sm text-gray-800 shadow-sm">
               <span>Filter (3)</span>
               <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"></path></svg>
             </button>
           </div>
           
           {/* Grid / List Toggles */}
           <div className="flex items-center border border-gray-300 rounded overflow-hidden bg-white shrink-0 shadow-sm">
              <button onClick={() => setViewMode('grid')} className={`p-1.5 transition-colors ${viewMode === 'grid' ? 'bg-gray-100 text-gray-800' : 'text-gray-400 hover:text-gray-600'}`}>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M4 4h6v6H4V4zm10 0h6v6h-6V4zM4 14h6v6H4v-6zm10 0h6v6h-6v-6z"></path></svg>
              </button>
              <div className="w-px h-5 bg-gray-300"></div>
              <button onClick={() => setViewMode('list')} className={`p-1.5 transition-colors ${viewMode === 'list' ? 'bg-gray-100 text-gray-800' : 'text-gray-400 hover:text-gray-600'}`}>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M4 6h16v2H4V6zm0 5h16v2H4v-2zm0 5h16v2H4v-2z"></path></svg>
              </button>
           </div>
         </div>

         {/* Active Filter Chips */}
         <div className="flex overflow-x-auto gap-2 hide-scrollbar pt-1">
            {activeFiltersMobile.map((filter, idx) => (
              <div key={idx} className="flex items-center gap-1 border border-blue-400 text-gray-600 bg-white px-2 py-1 rounded text-sm whitespace-nowrap shadow-sm">
                {filter}
                <button className="text-gray-400 hover:text-gray-600 focus:outline-none ml-1">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"></path></svg>
                </button>
              </div>
            ))}
         </div>
      </div>

      {/* ==========================================
          DESKTOP ONLY TOP BAR
          ========================================== */}
      <div className="hidden md:flex bg-white border border-gray-200 rounded-lg p-3 flex-col space-y-3">
        <div className="flex items-center justify-between gap-3">
          <div className="text-gray-800 text-base">
            12,911 items in <span className="font-bold">Mobile accessory</span>
          </div>

          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 cursor-pointer text-gray-800 text-sm">
              <input type="checkbox" className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500" />
              Verified only
            </label>

            <div className="border border-gray-300 rounded-md px-3 py-1.5 flex items-center bg-white text-sm text-gray-800 cursor-pointer hover:border-gray-400">
              <span className="mr-6">Featured</span>
              <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
            </div>

            <div className="flex items-center border border-gray-300 rounded-md overflow-hidden bg-white">
               <button onClick={() => setViewMode('grid')} className={`px-2 py-1.5 transition-colors ${viewMode === 'grid' ? 'bg-gray-100 text-gray-800' : 'text-gray-500 hover:bg-gray-50'}`}>
                 <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M4 4h6v6H4V4zm10 0h6v6h-6V4zM4 14h6v6H4v-6zm10 0h6v6h-6v-6z"></path></svg>
               </button>
               <div className="w-px h-5 bg-gray-300"></div>
               <button onClick={() => setViewMode('list')} className={`px-2 py-1.5 transition-colors ${viewMode === 'list' ? 'bg-gray-100 text-gray-800' : 'text-gray-500 hover:bg-gray-50'}`}>
                 <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M4 6h16v2H4V6zm0 5h16v2H4v-2zm0 5h16v2H4v-2z"></path></svg>
               </button>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-gray-100">
          {activeFiltersDesktop.map((filter, idx) => (
            <div key={idx} className="flex items-center gap-1 border border-blue-500 text-gray-600 bg-white px-2 py-1 rounded text-sm">
              {filter}
              <button className="text-gray-400 hover:text-gray-600 focus:outline-none ml-1">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"></path></svg>
              </button>
            </div>
          ))}
          <button className="text-blue-600 text-sm ml-2 hover:underline">Clear all filter</button>
        </div>
      </div>

    </div>
  );
}