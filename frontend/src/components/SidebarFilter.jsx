import React, { useState } from 'react';

export default function SidebarFilter() {
  // Simple state toggles for collapsible sections (optional but nice for UX)
  const [openSections, setOpenSections] = useState({
    category: true,
    brands: true,
    features: true,
    price: true,
    condition: true,
    ratings: true,
    manufacturer: false
  });

  const toggleSection = (section) => {
    setOpenSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  // SVG Chevron for the accordion headers
  const Chevron = ({ isOpen }) => (
    <svg className={`w-4 h-4 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
    </svg>
  );

  return (
    <div className="w-full">
      {/* 1. Category Section */}
      <div className="py-3">
        <div className="flex justify-between items-center cursor-pointer mb-3" onClick={() => toggleSection('category')}>
          <h4 className="font-bold text-gray-800 text-sm">Category</h4>
          <Chevron isOpen={openSections.category} />
        </div>
        {openSections.category && (
          <ul className="text-gray-600 text-sm space-y-3">
            <li className="cursor-pointer hover:text-blue-600">Mobile accessory</li>
            <li className="cursor-pointer hover:text-blue-600">Electronics</li>
            <li className="cursor-pointer hover:text-blue-600">Smartphones</li>
            <li className="cursor-pointer hover:text-blue-600">Modern tech</li>
            <li className="text-blue-600 cursor-pointer hover:underline mt-1">See all</li>
          </ul>
        )}
      </div>

      <hr className="border-gray-200" />

      {/* 2. Brands Section */}
      <div className="py-4">
        <div className="flex justify-between items-center cursor-pointer mb-3" onClick={() => toggleSection('brands')}>
          <h4 className="font-bold text-gray-800 text-sm">Brands</h4>
          <Chevron isOpen={openSections.brands} />
        </div>
        {openSections.brands && (
          <div className="space-y-3 text-sm text-gray-600">
            {/* Matches the active states from your screenshot */}
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" defaultChecked className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500" /> Samsung
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" defaultChecked className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500" /> Apple
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500" /> Huawei
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" defaultChecked className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500" /> Pocco
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500" /> Lenovo
            </label>
            <div className="text-blue-600 cursor-pointer hover:underline mt-2">See all</div>
          </div>
        )}
      </div>

      <hr className="border-gray-200" />

      {/* 3. Features Section */}
      <div className="py-4">
        <div className="flex justify-between items-center cursor-pointer mb-3" onClick={() => toggleSection('features')}>
          <h4 className="font-bold text-gray-800 text-sm">Features</h4>
          <Chevron isOpen={openSections.features} />
        </div>
        {openSections.features && (
          <div className="space-y-3 text-sm text-gray-600">
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" defaultChecked className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500" /> Metallic
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500" /> Plastic cover
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500" /> 8GB Ram
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500" /> Super power
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500" /> Large Memory
            </label>
            <div className="text-blue-600 cursor-pointer hover:underline mt-2">See all</div>
          </div>
        )}
      </div>

      <hr className="border-gray-200" />

      {/* 4. Price Range Section */}
      <div className="py-4">
        <div className="flex justify-between items-center cursor-pointer mb-4" onClick={() => toggleSection('price')}>
          <h4 className="font-bold text-gray-800 text-sm">Price range</h4>
          <Chevron isOpen={openSections.price} />
        </div>
        {openSections.price && (
          <div>
            {/* Visual Slider Bar Proxy */}
            <div className="relative w-full h-1 bg-gray-200 rounded mb-4">
               <div className="absolute left-1/4 right-1/4 h-full bg-blue-500 rounded"></div>
               <div className="absolute left-1/4 -mt-1.5 w-4 h-4 bg-white border-2 border-blue-500 rounded-full shadow cursor-pointer"></div>
               <div className="absolute right-1/4 -mt-1.5 w-4 h-4 bg-white border-2 border-blue-500 rounded-full shadow cursor-pointer"></div>
            </div>
            {/* Inputs */}
            <div className="flex items-end gap-2">
              <div className="flex-1">
                <label className="text-xs text-gray-500 mb-1 block">Min</label>
                <input type="text" placeholder="0" className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm outline-none focus:border-blue-500" />
              </div>
              <div className="flex-1">
                <label className="text-xs text-gray-500 mb-1 block">Max</label>
                <input type="text" placeholder="999999" className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm outline-none focus:border-blue-500" />
              </div>
            </div>
            <button className="w-full mt-3 bg-white border border-gray-300 text-blue-600 font-medium py-1.5 rounded text-sm hover:bg-gray-50 transition-colors shadow-sm">
              Apply
            </button>
          </div>
        )}
      </div>

      <hr className="border-gray-200" />

      {/* 5. Condition Section */}
      <div className="py-4">
        <div className="flex justify-between items-center cursor-pointer mb-3" onClick={() => toggleSection('condition')}>
          <h4 className="font-bold text-gray-800 text-sm">Condition</h4>
          <Chevron isOpen={openSections.condition} />
        </div>
        {openSections.condition && (
          <div className="space-y-3 text-sm text-gray-600">
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="radio" name="condition" defaultChecked className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500" /> Any
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="radio" name="condition" className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500" /> Refurbished
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="radio" name="condition" className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500" /> Brand new
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="radio" name="condition" className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500" /> Old items
            </label>
          </div>
        )}
      </div>

      <hr className="border-gray-200" />

      {/* 6. Ratings Section */}
      <div className="py-4">
        <div className="flex justify-between items-center cursor-pointer mb-3" onClick={() => toggleSection('ratings')}>
          <h4 className="font-bold text-gray-800 text-sm">Ratings</h4>
          <Chevron isOpen={openSections.ratings} />
        </div>
        {openSections.ratings && (
          <div className="space-y-3 text-sm text-gray-600">
            {[5, 4, 3, 2].map(starCount => (
              <label key={starCount} className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500" />
                <div className="flex text-orange-400 gap-0.5">
                  {/* Render active stars */}
                  {[...Array(starCount)].map((_, i) => (
                    <span key={`full-${i}`}>★</span>
                  ))}
                  {/* Render empty stars */}
                  {[...Array(5 - starCount)].map((_, i) => (
                    <span key={`empty-${i}`} className="text-gray-300">★</span>
                  ))}
                </div>
              </label>
            ))}
          </div>
        )}
      </div>

      <hr className="border-gray-200" />

      {/* 7. Manufacturer Section (Closed by default) */}
      <div className="py-4">
        <div className="flex justify-between items-center cursor-pointer" onClick={() => toggleSection('manufacturer')}>
          <h4 className="font-bold text-gray-800 text-sm">Manufacturer</h4>
          <Chevron isOpen={openSections.manufacturer} />
        </div>
      </div>

    </div>
  );
}