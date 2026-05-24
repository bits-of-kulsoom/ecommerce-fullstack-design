// src/components/SidebarFilter.jsx
import React, { useState, useEffect } from 'react';

export default function SidebarFilter({ currentCategory, setSearchParams, searchParams }) {
  const [openSections, setOpenSections] = useState({
    category: true, brands: true, features: true, price: true, condition: true, ratings: true
  });

  // Local state for price inputs so the user can type without the UI freezing
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });

  // Sync local price inputs with URL if the page reloads
  useEffect(() => {
    setPriceRange({
      min: searchParams.get('minPrice') || '',
      max: searchParams.get('maxPrice') || ''
    });
  }, [searchParams]);

  const toggleSection = (section) => setOpenSections(prev => ({ ...prev, [section]: !prev[section] }));

  // --- CORE ROUTING LOGIC ---
  const updateParam = (key, value) => {
    const newParams = new URLSearchParams(searchParams);
    if (value) newParams.set(key, value);
    else newParams.delete(key);
    newParams.set('page', '1');
    setSearchParams(newParams);
  };

  const handleBrandToggle = (brandName) => {
    const currentBrands = searchParams.get('brand') ? searchParams.get('brand').split(',') : [];
    const newBrands = currentBrands.includes(brandName)
      ? currentBrands.filter(b => b !== brandName)
      : [...currentBrands, brandName];
    
    updateParam('brand', newBrands.join(','));
  };

  const handlePriceApply = () => {
    const newParams = new URLSearchParams(searchParams);
    if (priceRange.min) newParams.set('minPrice', priceRange.min);
    else newParams.delete('minPrice');
    
    if (priceRange.max) newParams.set('maxPrice', priceRange.max);
    else newParams.delete('maxPrice');
    
    newParams.set('page', '1');
    setSearchParams(newParams);
  };

  // --- DATA ---
  const categories = [
    { name: 'All Products', value: '' }, { name: 'Tech & Gadgets', value: 'tech' },
    { name: 'Home Furniture', value: 'furniture' }, { name: 'Clothing & Wear', value: 'clothing' },
    { name: 'Cosmetics', value: 'cosmetics' }, { name: 'Other Accessories', value: 'other' }
  ];
  const brandsList = ['Samsung', 'Apple', 'Huawei', 'Pocco', 'Lenovo', 'HomeCo', 'KitchenPro'];
  const currentSelectedBrands = searchParams.get('brand') ? searchParams.get('brand').split(',') : [];

  const Chevron = ({ isOpen }) => (
    <svg className={`w-4 h-4 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
    </svg>
  );

  return (
    <div className="w-full">
      
      {/* 1. Category */}
      <div className="py-3">
        <div className="flex justify-between items-center cursor-pointer mb-3" onClick={() => toggleSection('category')}>
          <h4 className="font-bold text-gray-800 text-sm">Category</h4>
          <Chevron isOpen={openSections.category} />
        </div>
        {openSections.category && (
          <ul className="text-gray-600 text-sm space-y-3">
            {categories.map((cat, idx) => (
              <li key={idx} onClick={() => updateParam('category', cat.value)} className={`cursor-pointer transition-colors ${currentCategory === cat.value ? 'text-blue-600 font-bold' : 'hover:text-blue-600'}`}>
                {cat.name}
              </li>
            ))}
          </ul>
        )}
      </div>
      <hr className="border-gray-200" />

      {/* 2. Brands (NOW DYNAMIC) */}
      <div className="py-4">
        <div className="flex justify-between items-center cursor-pointer mb-3" onClick={() => toggleSection('brands')}>
          <h4 className="font-bold text-gray-800 text-sm">Brands</h4>
          <Chevron isOpen={openSections.brands} />
        </div>
        {openSections.brands && (
          <div className="space-y-3 text-sm text-gray-600">
            {brandsList.map(brand => (
              <label key={brand} className="flex items-center gap-3 cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={currentSelectedBrands.includes(brand)}
                  onChange={() => handleBrandToggle(brand)}
                  className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500 cursor-pointer" 
                /> 
                {brand}
              </label>
            ))}
          </div>
        )}
      </div>
      <hr className="border-gray-200" />

      {/* 3. Price Range (NOW DYNAMIC) */}
      <div className="py-4">
        <div className="flex justify-between items-center cursor-pointer mb-4" onClick={() => toggleSection('price')}>
          <h4 className="font-bold text-gray-800 text-sm">Price range</h4>
          <Chevron isOpen={openSections.price} />
        </div>
        {openSections.price && (
          <div>
            <div className="flex items-end gap-2">
              <div className="flex-1">
                <label className="text-xs text-gray-500 mb-1 block">Min ($)</label>
                <input 
                  type="number" 
                  min="0"
                  placeholder="0" 
                  value={priceRange.min}
                  onChange={(e) => setPriceRange(prev => ({ ...prev, min: e.target.value }))}
                  className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm outline-none focus:border-blue-500" 
                />
              </div>
              <div className="flex-1">
                <label className="text-xs text-gray-500 mb-1 block">Max ($)</label>
                <input 
                  type="number" 
                  min="0"
                  placeholder="9999" 
                  value={priceRange.max}
                  onChange={(e) => setPriceRange(prev => ({ ...prev, max: e.target.value }))}
                  className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm outline-none focus:border-blue-500" 
                />
              </div>
            </div>
            <button 
              onClick={handlePriceApply}
              className="w-full mt-3 bg-white border border-gray-300 text-blue-600 font-medium py-1.5 rounded text-sm hover:bg-gray-50 transition-colors shadow-sm cursor-pointer"
            >
              Apply Filter
            </button>
          </div>
        )}
      </div>

    </div>
  );
}