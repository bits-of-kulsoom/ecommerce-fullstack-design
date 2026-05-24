import React, { useState } from 'react';

// --- Component Imports ---
import SidebarFilter from '../components/SidebarFilter';
import ListingTopBar from '../components/ListingTopBar';
import ProductCard from '../components/ProductCard';
import Pagination from '../components/Pagination';

// --- Mock Data Image Imports ---
import canoncamera from '../assets/Image/tech/canoncamera.png';
import phone from '../assets/Image/tech/smartphones.png';
import tablet from '../assets/Image/tech/tablets.png';
import laptop from '../assets/Image/tech/laptop.png';
import watch from '../assets/Image/tech/smartwatch.png';
import camera from '../assets/Image/tech/camera.png';

// --- Mock Product Data ---
const productData = [
  {
    title: 'Canon Camera EOS 2000, Black 10x zoom',
    price: '$998.00',
    oldPrice: '$1128.00',
    rating: '7.5',
    orders: '154',
    description: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua',
    img: canoncamera
  },
  {
    title: 'GoPro HERO6 4K Action Camera - Black',
    price: '$998.00',
    oldPrice: '$1128.00',
    rating: '7.5',
    orders: '154',
    description: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit',
    img: phone
  },
  {
    title: 'GoPro HERO6 4K Action Camera - Black',
    price: '$998.00',
    oldPrice: '$1128.00',
    rating: '7.5',
    orders: '154',
    description: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit',
    img: tablet
  },
  {
    title: 'GoPro HERO6 4K Action Camera - Black',
    price: '$998.00',
    oldPrice: '$1128.00',
    rating: '7.5',
    orders: '154',
    description: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit',
    img: laptop
  },
  {
    title: 'GoPro HERO6 4K Action Camera - Black',
    price: '$998.00',
    oldPrice: '$1128.00',
    rating: '7.5',
    orders: '154',
    description: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit',
    img: watch
  },
  {
    title: 'GoPro HERO6 4K Action Camera - Black',
    price: '$998.00',
    oldPrice: '$1128.00',
    rating: '7.5',
    orders: '154',
    description: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit',
    img: camera
  }
];

export default function ProductListing() {
  // State to track which view the user has selected (defaults to 'grid' on web)
  const [viewMode, setViewMode] = useState('grid'); 

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans pb-10">
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        
        {/* Breadcrumb Navigation */}
        <nav className="text-sm text-gray-500 mb-4 hidden md:block">
          Home <span className="mx-1">{'>'}</span> Clothings <span className="mx-1">{'>'}</span> Men's wear <span className="mx-1">{'>'}</span> <span className="text-gray-800">Summer clothing</span>
        </nav>

        <div className="flex flex-col md:flex-row gap-6">
          
          {/* Left Sidebar (Filters) - Hidden on Mobile */}
          <aside className="hidden md:block w-64 shrink-0">
            <SidebarFilter />
          </aside>

          {/* Right Main Content Area */}
          <div className="flex-1 space-y-4">
            
            {/* Top Bar with View Toggles and Active Filters */}
            <ListingTopBar viewMode={viewMode} setViewMode={setViewMode} />

            {/* Product Display Area - Dynamically swaps CSS classes based on state */}
            <div className={`mt-4 ${viewMode === 'grid' ? 'grid grid-cols-2 lg:grid-cols-3 gap-4' : 'flex flex-col gap-4'}`}>
              {productData.map((item, idx) => (
                <ProductCard 
                  key={idx} 
                  product={item} 
                  viewMode={viewMode} 
                />
              ))}
            </div>

            {/* Pagination Component */}
            <Pagination />

          </div>
        </div>
      </main>
    </div>
  );
}