import React from 'react';

// --- Placeholder Asset Imports ---
// Replace these with your actual image paths from your assets folder
import mainShirt from '../assets/Layout/alibaba/Image/cloth/shirt.png'; 
import flagDE from '../assets/Layout1/Image/flags/DE.png';
// --- Mock Data Arrays for the Bottom Sections ---

import relatedWatch from '../assets/Image/tech/smartwatch.png'
import relatedHeadphones from '../assets/Image/tech/gamingset.png'


import polo from '../assets/Layout/alibaba/Image/cloth/shirt.png';
import blazer from '../assets/Layout/alibaba/Image/cloth/coat.png';
import relatedWallet from '../assets/Layout/alibaba/Image/cloth/walletline.png'; // blue wallet
import backpack from '../assets/Layout/alibaba/Image/cloth/bag.png';
import relatedShorts from '../assets/Layout/alibaba/Image/cloth/shorts.png';
import relatedOrganizer from '../assets/Image/interior/pots.png';
import relatedKettle from '../assets/Image/tech/electrickettle.png';

const youMayLikeData = [
  { title: 'Men Blazers Sets Elegant Formal', price: '$7.00 - $99.50', img: blazer },
  { title: 'Men Shirt Sleeve Polo Contrast', price: '$7.00 - $99.50', img: polo },
  { title: 'Apple Watch Series Space Gray', price: '$7.00 - $99.50', img: relatedWatch },
  { title: 'Basketball Crew Socks Long Stuff', price: '$7.00 - $99.50', img: polo },
  { title: 'New Summer Men\'s castrol T-Shirts', price: '$7.00 - $99.50', img: backpack },
];

const relatedProductsData = [
  { title: 'Xiaomi Redmi 8 Original', price: '$32.00-$40.00', img: relatedWallet },
  { title: 'Xiaomi Redmi 8 Original', price: '$32.00-$40.00', img: relatedWatch },
  { title: 'Xiaomi Redmi 8 Original', price: '$32.00-$40.00', img: relatedHeadphones },
  { title: 'Xiaomi Redmi 8 Original', price: '$32.00-$40.00', img: relatedShorts },
  { title: 'Xiaomi Redmi 8 Original', price: '$32.00-$40.00', img: relatedKettle },
  { title: 'Xiaomi Redmi 8 Original', price: '$32.00-$40.00', img: relatedOrganizer },
];


export default function ProductDetail() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans pb-10">
      
      {/* Top Header would go here */}

      <main className="max-w-7xl mx-auto px-0 md:px-4 sm:px-6 lg:px-8 py-4">
        
        {/* Breadcrumb Navigation (Hidden on mobile) */}
        <nav className="text-sm text-gray-500 mb-6 hidden md:block">
          Home <span className="mx-1">{'>'}</span> Clothings <span className="mx-1">{'>'}</span> Men's wear <span className="mx-1">{'>'}</span> <span className="text-gray-800">Summer clothing</span>
        </nav>

        {/* --- TOP SECTION: Gallery, Info, Supplier --- */}
        <div className="bg-white border-y md:border border-gray-200 md:rounded-lg p-4 md:p-6 mb-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* 1. Product Gallery (Left) */}
            <div className="lg:col-span-4 flex flex-col gap-4">
              {/* Main Image Box */}
              <div className="relative w-full aspect-square bg-gray-100 md:bg-white md:border md:border-gray-200 rounded-lg flex items-center justify-center p-4">
                <img src={mainShirt} alt="Mens Long Sleeve" className="max-w-full max-h-full object-contain mix-blend-multiply" />
                
                {/* Mobile Swipe Arrows (Hidden on Desktop) */}
                <div className="md:hidden absolute bottom-4 right-4 flex gap-2">
                  <button className="w-8 h-8 bg-gray-300/80 rounded-full flex items-center justify-center text-white backdrop-blur-sm">←</button>
                  <button className="w-8 h-8 bg-gray-300/80 rounded-full flex items-center justify-center text-white backdrop-blur-sm">→</button>
                </div>
              </div>

              {/* Desktop Thumbnails (Hidden on Mobile) */}
              <div className="hidden md:flex gap-2">
                {[1, 2, 3, 4, 5].map((thumb, idx) => (
                  <div key={idx} className={`w-14 h-14 border rounded-md flex items-center justify-center cursor-pointer p-1 ${idx === 0 ? 'border-gray-400' : 'border-gray-200 hover:border-gray-300'}`}>
                    <img src={mainShirt} alt={`thumb-${idx}`} className="max-w-full max-h-full object-contain opacity-70" />
                  </div>
                ))}
              </div>
            </div>

            {/* 2. Product Information (Middle) */}
            <div className="lg:col-span-5 flex flex-col">
              {/* Stock & Title */}
              <div className="hidden md:flex items-center text-green-600 text-sm font-medium mb-1">
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                In stock
              </div>
              <h1 className="text-xl md:text-2xl font-bold text-gray-900 leading-tight mb-3">
                Mens Long Sleeve T-shirt Cotton Base Layer Slim Muscle
              </h1>
              
              {/* Ratings */}
              <div className="flex items-center gap-3 text-sm text-gray-500 mb-4">
                <div className="flex items-center text-orange-400">
                  ★★★★<span className="text-gray-300">★</span> <span className="ml-1 text-orange-400 font-medium">9.3</span>
                </div>
                <span className="text-gray-300">•</span>
                <span className="flex items-center gap-1">💬 32 reviews</span>
                <span className="text-gray-300">•</span>
                <span className="flex items-center gap-1">🛒 154 sold</span>
              </div>

              {/* Pricing Block - Desktop Tiered vs Mobile Single */}
              <div className="bg-red-50 hidden md:flex items-center divide-x divide-red-100 p-4 rounded-sm mb-4">
                <div className="pr-6">
                  <div className="text-red-500 font-bold text-xl">$98.00</div>
                  <div className="text-gray-500 text-xs mt-0.5">50-100 pcs</div>
                </div>
                <div className="px-6">
                  <div className="text-gray-800 font-bold text-xl">$90.00</div>
                  <div className="text-gray-500 text-xs mt-0.5">100-700 pcs</div>
                </div>
                <div className="pl-6">
                  <div className="text-gray-800 font-bold text-xl">$78.00</div>
                  <div className="text-gray-500 text-xs mt-0.5">700+ pcs</div>
                </div>
              </div>

              {/* Mobile Only Pricing & CTA */}
              <div className="md:hidden flex flex-col mb-4">
                <div className="flex items-baseline gap-2 mb-3">
                  <span className="text-red-500 font-bold text-2xl">$129.95</span>
                  <span className="text-gray-500 text-sm">(50-100 pcs)</span>
                </div>
                <div className="flex gap-2">
                  <button className="flex-1 bg-blue-600 text-white font-medium py-2.5 rounded-md hover:bg-blue-700">Send inquiry</button>
                  <button className="px-4 border border-gray-300 rounded-md text-blue-600 flex items-center justify-center bg-white"><svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg></button>
                </div>
              </div>

              {/* Specs Grid */}
              <div className="grid grid-cols-[120px_1fr] gap-y-3 text-sm pt-2">
                <div className="text-gray-400">Price:</div>
                <div className="text-gray-800">Negotiable</div>
                <div className="text-gray-400">Type:</div>
                <div className="text-gray-800">Classic shoes</div>
                <div className="text-gray-400">Material:</div>
                <div className="text-gray-800">Plastic material</div>
                <div className="text-gray-400">Design:</div>
                <div className="text-gray-800">Modern nice</div>
                
                <div className="col-span-2 border-t border-gray-200 my-1 hidden md:block"></div>
                
                <div className="text-gray-400 hidden md:block">Customization:</div>
                <div className="text-gray-800 hidden md:block">Customized logo and design custom packages</div>
                <div className="text-gray-400 hidden md:block">Protection:</div>
                <div className="text-gray-800 hidden md:block">Refund Policy</div>
                <div className="text-gray-400 hidden md:block">Warranty:</div>
                <div className="text-gray-800 hidden md:block">2 years full warranty</div>
              </div>

              {/* Mobile Only Short Description */}
              <div className="md:hidden mt-4 text-gray-600 text-sm leading-relaxed">
                Info about edu item is an ideal companion for anyone engaged in learning. The drone provides precise and ... 
                <span className="text-blue-600 font-medium ml-1 cursor-pointer">Read more</span>
              </div>
            </div>

            {/* 3. Supplier Card (Right on Web, Bottom on Mobile) */}
            <div className="lg:col-span-3">
              <div className="border border-gray-200 rounded-md p-4 shadow-sm bg-white">
                {/* Supplier Header */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-teal-100 text-teal-500 rounded font-bold text-2xl flex items-center justify-center shrink-0">R</div>
                  <div>
                    <div className="text-gray-500 text-xs">Supplier</div>
                    <div className="font-medium text-gray-800 leading-tight">Guanjoi Trading LLC</div>
                  </div>
                </div>

                <hr className="border-gray-200 mb-4" />

                {/* Supplier Badges */}
                <div className="space-y-2.5 text-sm text-gray-500 mb-5">
                  <div className="flex items-center gap-2">
                    <img src={flagDE} alt="Germany" className="w-4 h-3 object-cover rounded-xs" />
                    <span>Germany, Berlin</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
                    <span>Verified Seller</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    <span>Worldwide shipping</span>
                  </div>
                </div>

                {/* Desktop CTA Buttons (Hidden on Mobile) */}
                <div className="hidden md:flex flex-col gap-2">
                  <button className="w-full bg-blue-600 text-white font-medium py-2 rounded text-sm hover:bg-blue-700 transition-colors">Send inquiry</button>
                  <button className="w-full bg-white border border-gray-300 text-blue-600 font-medium py-2 rounded text-sm hover:bg-gray-50 transition-colors">Seller's profile</button>
                </div>
              </div>

              {/* Save for Later Button */}
              <div className="hidden md:flex justify-center mt-4 text-blue-600 text-sm font-medium cursor-pointer hover:underline items-center gap-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
                Save for later
              </div>
            </div>

          </div>
        </div>
        
        {/* --- BOTTOM SECTION (Tabs, You May Like, Related) will go here --- */}
                {/* --- BOTTOM SECTION: Tabs, You May Like, Related, Banner --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LEFT COLUMN: Tabs & Description (Hidden on mobile as per design) */}
          <div className="hidden md:block lg:col-span-8 xl:col-span-9 bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
            
            {/* Tabs Header */}
            <div className="flex gap-6 border-b border-gray-200 text-sm font-medium mb-6">
              <span className="text-blue-600 border-b-2 border-blue-600 pb-3 cursor-pointer">Description</span>
              <span className="text-gray-500 pb-3 cursor-pointer hover:text-gray-800 transition-colors">Reviews</span>
              <span className="text-gray-500 pb-3 cursor-pointer hover:text-gray-800 transition-colors">Shipping</span>
              <span className="text-gray-500 pb-3 cursor-pointer hover:text-gray-800 transition-colors">About seller</span>
            </div>

            {/* Tab Content: Description Paragraphs */}
            <div className="text-gray-600 text-sm leading-relaxed space-y-4 mb-6">
              <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
              <p>
                Quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
              </p>
            </div>

            {/* Tab Content: Specs Table */}
            <table className="w-full md:w-3/4 border border-gray-200 text-sm text-gray-600 mb-6">
              <tbody>
                <tr className="border-b border-gray-200"><td className="bg-gray-50 p-2.5 w-1/3 border-r border-gray-200 text-gray-500">Model</td><td className="p-2.5">#8786867</td></tr>
                <tr className="border-b border-gray-200"><td className="bg-gray-50 p-2.5 w-1/3 border-r border-gray-200 text-gray-500">Style</td><td className="p-2.5">Classic style</td></tr>
                <tr className="border-b border-gray-200"><td className="bg-gray-50 p-2.5 w-1/3 border-r border-gray-200 text-gray-500">Certificate</td><td className="p-2.5">ISO-898921212</td></tr>
                <tr className="border-b border-gray-200"><td className="bg-gray-50 p-2.5 w-1/3 border-r border-gray-200 text-gray-500">Size</td><td className="p-2.5">34mm x 450mm x 19mm</td></tr>
                <tr><td className="bg-gray-50 p-2.5 w-1/3 border-r border-gray-200 text-gray-500">Memory</td><td className="p-2.5">36GB RAM</td></tr>
              </tbody>
            </table>

            {/* Tab Content: Features Checklist */}
            <ul className="space-y-2 text-sm text-gray-600">
              {['Some great feature name here', 'Lorem ipsum dolor sit amet, consectetur', 'Duis aute irure dolor in reprehenderit', 'Some great feature name here'].map((feature, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          {/* RIGHT COLUMN: You May Like (Hidden on mobile) */}
          <div className="hidden lg:block lg:col-span-4 xl:col-span-3 border border-gray-200 rounded-lg p-4 bg-white shadow-sm">
            <h3 className="font-bold text-gray-800 mb-4">You may like</h3>
            <div className="flex flex-col gap-4">
              {youMayLikeData.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 cursor-pointer group">
                  <div className="w-16 h-16 border border-gray-200 rounded-md flex items-center justify-center p-1 shrink-0 bg-white">
                    <img src={item.img} alt={item.title} className="max-w-full max-h-full object-contain" />
                  </div>
                  <div>
                    <h4 className="text-sm text-gray-800 font-medium leading-snug group-hover:text-blue-600 transition-colors line-clamp-2">{item.title}</h4>
                    <p className="text-gray-400 text-xs mt-1">{item.price}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* --- RELATED PRODUCTS SCROLLER --- */}
        <div className="bg-white border-y md:border border-gray-200 md:rounded-lg p-4 md:p-6 mt-6 shadow-sm">
          <h3 className="font-bold text-gray-800 mb-4 text-lg">Related products</h3>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-3 md:gap-4">
            {relatedProductsData.map((item, idx) => (
              <div key={idx} className="flex flex-col cursor-pointer group">
                <div className="w-full aspect-square bg-gray-50 border border-gray-100 rounded-md flex items-center justify-center p-4 mb-3 group-hover:border-gray-200 transition-colors">
                  <img src={item.img} alt={item.title} className="max-w-full max-h-full object-contain mix-blend-multiply" />
                </div>
                <h4 className="text-sm text-gray-700 leading-snug truncate">{item.title}</h4>
                <p className="text-gray-400 text-sm mt-1">{item.price}</p>
              </div>
            ))}
          </div>
        </div>

        {/* --- SUPER DISCOUNT BANNER (Hidden on mobile) --- */}
        <div className="hidden md:flex bg-blue-600 rounded-lg mt-6 p-6 md:px-8 flex-col md:flex-row justify-between items-center text-white shadow-md">
          <div className="mb-4 md:mb-0 text-center md:text-left">
            <h3 className="text-xl md:text-2xl font-bold tracking-tight">Super discount on more than 100 USD</h3>
            <p className="text-sm text-blue-200 mt-1">Have you ever finally just write dummy info</p>
          </div>
          <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2.5 rounded-md text-sm font-medium transition-colors shadow-sm whitespace-nowrap">
            Shop now
          </button>
        </div>
      </main>
    </div>
  );
}