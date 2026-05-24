// src/pages/Home.jsx
import React, { useState, useEffect } from 'react';

import HeroSection from '../components/HeroSection';
import DealsSection from '../components/DealsSection';
import CategoryBlock from '../components/CategoryBlock';
import InquiryBanner from '../components/InquiryBanner';
import ProductGrid from '../components/ProductGrid';
import ExtraServices from '../components/ExtraServices';
import SuppliersByRegion from '../components/SupplierByRegion';

import homeImg from "../assets/Image/backgrounds/homeOutdoor.png";
import gadgetsImg from "../assets/Image/backgrounds/consumerGadgets.png";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch all products exactly once when the Home page mounts
  useEffect(() => {
    const fetchInventory = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/products');
        const data = await res.json();
        
        if (data.success) {
          setProducts(data.products);
        }
      } catch (error) {
        console.error("Home Page Fetch Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchInventory();
  }, []);

  // Filter the master list into specific sub-arrays for the UI blocks
  const techProducts = products.filter(p => p.category === 'tech');
  const furnitureProducts = products.filter(p => p.category === 'furniture');
  
  // Deals section gets the top 5 highest rated products (mocking a "Hot Deals" algorithm)
  const topDeals = [...products].sort((a, b) => b.rating - a.rating).slice(0, 5);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 space-y-6">
        <HeroSection />
        
        {/* Pass our dynamically sorted arrays down as props */}
        <DealsSection dealsData={topDeals} />
        
        <CategoryBlock 
          title="Home and outdoor" 
          bannerBg={homeImg} 
          items={furnitureProducts.slice(0, 8)} // Limits to 8 items max
        />
        
        <CategoryBlock 
          title="Consumer electronics and gadgets" 
          bannerBg={gadgetsImg} 
          items={techProducts.slice(0, 8)} 
        />
        
        <InquiryBanner />
        
        {/* Pass the first 10 items of the entire inventory for the bottom grid */}
        <ProductGrid recommendedItems={products.slice(0, 10)} />
        
        <ExtraServices />
        <SuppliersByRegion />
      </main>
    </div>
  );
}