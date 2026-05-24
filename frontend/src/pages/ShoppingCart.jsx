import React from 'react';

import blenders from '../assets/Image/interior/blenders.png'
import dishes from '../assets/Image/interior/dishes.png'
import mixer from '../assets/Image/interior/mixer.png'
import pots from '../assets/Image/interior/pots.png'
import homeappliance from '../assets/Image/interior/homeappliance.png'
import softchair from '../assets/Image/interior/softchair.png'
import plants from '../assets/Image/interior/plants.png'
import lamp from '../assets/Image/interior/lamps.png'

// for title = "Consumer electronics"
import watch from '../assets/Image/tech/smartwatch.png'
import laptop from '../assets/Image/tech/laptop.png'
import camera from '../assets/Image/tech/camera.png'
import headphones from '../assets/Image/tech/headphones.png'
import tablet from '../assets/Image/tech/tablets.png'
import gamingset from '../assets/Image/tech/gamingset.png'
import electrickettle from '../assets/Image/tech/electrickettle.png'
import phone from '../assets/Image/tech/smartphones.png'



import tshirt from '../assets/Layout/alibaba/Image/cloth/shirt.png';
import jacket from '../assets/Layout/alibaba/Image/cloth/jacket.png';
import coat from '../assets/Layout/alibaba/Image/cloth/coat.png';
import walletLine from '../assets/Layout/alibaba/Image/cloth/walletline.png'; // blue wallet
import backpack from '../assets/Layout/alibaba/Image/cloth/bag.png';
import shorts from '../assets/Layout/alibaba/Image/cloth/shorts.png';
import headset from '../assets/Image/tech/headphones.png';
import claypot from '../assets/Image/interior/pots.png';
import kettle from '../assets/Image/tech/electrickettle.png';



// --- Cart Item Image Imports ---



// --- Saved for Later Image Imports ---





// --- Static Payment Badge Vectors / Proxies ---
import visaIcon from '../assets/Layout/HeaderIcons/Vector.png'; // Use headers vector chevrons or text string proxies

export default function ShoppingCart() {
  
  const cartItems = [
    {
      id: 1,
      title: 'T-shirts with multiple colors, for men and lady',
      size: 'medium',
      color: 'blue',
      material: 'Plastic',
      seller: 'Artel Market',
      price: 78.99,
      qty: 2,
      img: tshirt
    },
    {
      id: 2,
      title: 'Solid Backpack blue jeans large size',
      size: 'medium',
      color: 'blue',
      material: 'Plastic',
      seller: 'Best factory LLC',
      price: 39.00,
      qty: 1,
      img: backpack
    },
    {
      id: 3,
      title: 'Water boiler black for kitchen, 1200 Watt',
      size: 'medium',
      color: 'blue',
      material: 'Plastic',
      seller: 'Artel Market',
      price: 78.99,
      qty: 2,
      img: kettle
    }
  ];

  const savedItems = [
    { title: 'Regular Fit Resort Shirt', price: '$57.70', img: headset, desc: 'GoPro HERO6 4K Action Camera - Black' },
    { title: 'Regular Fit Resort Shirt', price: '$57.70', img: phone, desc: 'GoPro HERO6 4K Action Camera - Black' },
    { title: 'Regular Fit Resort Shirt', price: '$57.70', img: watch, desc: 'GoPro HERO6 4K Action Camera - Black' },
    { title: 'Regular Fit Resort Shirt', price: '$57.70', img: tablet, desc: 'GoPro HERO6 4K Action Camera - Black' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans pb-10">
      <main className="max-w-7xl mx-auto px-0 md:px-4 sm:px-6 lg:px-8 py-6">
        
        <h1 className="text-xl md:text-2xl font-bold text-gray-900 mb-6 px-4 md:px-0">My cart (3)</h1>

        {/* Two Column Grid Structure */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* LEFT COLUMN: Item Lists Block */}
          <div className="lg:col-span-8 xl:col-span-9 space-y-4">
            <div className="bg-white border-y md:border border-gray-200 md:rounded-lg p-4 md:p-5 shadow-sm">
              
              {/* Individual Item Map */}
              <div className="divide-y divide-gray-200">
                {cartItems.map((item) => (
                  <div key={item.id} className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row gap-4 relative">
                    
                    {/* Item Image */}
                    <div className="w-20 h-20 border border-gray-100 rounded-md p-1 flex items-center justify-center shrink-0 mx-auto sm:mx-0 bg-white">
                      <img src={item.img} alt={item.title} className="max-w-full max-h-full object-contain" />
                    </div>

                    {/* Meta Info Descriptions */}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm md:text-base font-medium text-gray-800 leading-snug pr-6 sm:pr-24">{item.title}</h3>
                      <p className="text-xs md:text-sm text-gray-400 mt-1 whitespace-nowrap overflow-hidden text-ellipsis">
                        Size: {item.size}, Color: {item.color}, <span className="hidden md:inline">Material: {item.material}</span>
                      </p>
                      <p className="text-xs md:text-sm text-gray-400">Seller: {item.seller}</p>
                      
                      {/* Control Actions Row (Web layout version buttons) */}
                      <div className="hidden sm:flex items-center gap-2 mt-3">
                        <button className="text-red-500 border border-gray-200 rounded px-2.5 py-1 text-xs font-medium bg-white hover:bg-gray-50">Remove</button>
                        <button className="text-blue-500 border border-gray-200 rounded px-2.5 py-1 text-xs font-medium bg-white hover:bg-gray-50">Save for later</button>
                      </div>
                    </div>

                    {/* Price and Quantity Side block selectors */}
                    <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-start gap-4 shrink-0 border-t sm:border-t-0 pt-3 sm:pt-0 border-gray-100">
                      
                      {/* Mobile quantity adjustments block vs desktop selects */}
                      <div className="sm:hidden flex border border-gray-300 rounded overflow-hidden h-9 bg-white items-center shadow-xs">
                        <button className="px-3 text-gray-500 text-lg hover:bg-gray-50 font-medium">-</button>
                        <div className="px-4 text-sm font-semibold text-gray-800 border-x border-gray-300 h-full flex items-center">{item.qty}</div>
                        <button className="px-3 text-gray-500 text-lg hover:bg-gray-50 font-medium">+</button>
                      </div>

                      <div className="hidden sm:block">
                        <select defaultValue={`Qty: ${item.qty}`} className="border border-gray-300 rounded px-2 py-1 text-sm bg-white text-gray-700 focus:outline-none">
                          <option>Qty: 1</option>
                          <option>Qty: 2</option>
                          <option>Qty: 3</option>
                        </select>
                      </div>

                      <span className="font-semibold text-gray-900 text-base sm:text-lg">${item.price.toFixed(2)}</span>
                    </div>

                    {/* Mobile vertical kebab action anchor floating option */}
                    <button className="sm:hidden absolute top-4 right-2 text-gray-400 text-xl font-bold">⋮</button>
                  </div>
                ))}
              </div>

              {/* Bottom Card Navigation actions */}
              <div className="flex items-center justify-between border-t border-gray-200 pt-4 mt-4 px-1">
                <button className="bg-blue-500 text-white px-4 py-2 rounded font-medium text-sm hover:bg-blue-600 transition-colors flex items-center gap-2">
                  <span>←</span> Back to shop
                </button>
                <button className="hidden sm:block text-blue-500 border border-gray-200 rounded px-4 py-2 text-sm font-medium bg-white hover:bg-gray-50">
                  Remove all
                </button>
              </div>

            </div>

            {/* Value Indicators Row (Hidden on mobile) */}
            <div className="hidden sm:flex items-center gap-6 text-gray-400 text-xs py-2 px-1">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-sm">🔒</span>
                <div><p className="text-gray-800 font-medium">Secure payment</p><p className="text-gray-400">Have you ever finally just</p></div>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-sm">💬</span>
                <div><p className="text-gray-800 font-medium">Customer support</p><p className="text-gray-400">Have you ever finally just</p></div>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-sm">🚚</span>
                <div><p className="text-gray-800 font-medium">Free delivery</p><p className="text-gray-400">Have you ever finally just</p></div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Checkouts & Summaries */}
          <div className="lg:col-span-4 xl:col-span-3 space-y-4 px-4 md:px-0">
            
            {/* Coupon Card Box (Hidden on Mobile) */}
            <div className="hidden lg:block bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
              <label className="text-sm text-gray-600 block mb-2">Have a coupon?</label>
              <div className="flex border border-gray-300 rounded-md overflow-hidden bg-white focus-within:ring-1 focus-within:ring-blue-500">
                <input type="text" placeholder="Add coupon" className="flex-1 px-3 py-2 text-sm outline-none bg-transparent" />
                <button className="bg-white text-blue-500 border-l border-gray-300 px-4 py-2 text-sm font-medium hover:bg-gray-50 transition-colors">Apply</button>
              </div>
            </div>

            {/* Pricing Total Summary Box */}
            <div className="bg-white border-y md:border border-gray-200 md:rounded-lg p-4 md:p-5 shadow-sm">
              <div className="space-y-3 text-sm border-b border-gray-100 pb-4 text-gray-500">
                <div className="flex justify-between"><span>Subtotal:</span><span className="text-gray-700 font-medium">$1403.97</span></div>
                <div className="flex justify-between text-red-500"><span>Discount:</span><span>-$60.00</span></div>
                <div className="flex justify-between text-green-500"><span>Tax:</span><span>+$14.00</span></div>
              </div>
              <div className="flex justify-between items-baseline pt-4 mb-4">
                <span className="font-bold text-gray-900 text-base md:text-lg">Total:</span>
                <span className="font-bold text-gray-900 text-xl md:text-2xl">$1357.97</span>
              </div>
              <button className="w-full bg-green-500 hover:bg-green-600 text-white font-medium py-3 rounded-md transition-colors text-center shadow-xs text-base">
                Checkout (3 items)
              </button>
              
              {/* Payment Type Brand Icons (Hidden on Mobile) */}
              <div className="hidden lg:flex items-center justify-center gap-2 mt-4 text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                <span className="border border-gray-200 rounded px-1.5 py-0.5 bg-white shadow-xs">Visa</span>
                <span className="border border-gray-200 rounded px-1.5 py-0.5 bg-white shadow-xs">MC</span>
                <span className="border border-gray-200 rounded px-1.5 py-0.5 bg-white shadow-xs">Paypal</span>
                <span className="border border-gray-200 rounded px-1.5 py-0.5 bg-white shadow-xs">Apple</span>
              </div>
            </div>

          </div>
        </div>

        {/* --- SAVED FOR LATER CONTAINER --- */}
        <div className="bg-white border-y md:border border-gray-200 md:rounded-lg p-4 md:p-6 mt-6 shadow-sm">
          <h2 className="font-bold text-gray-800 mb-4 text-lg md:text-xl tracking-tight px-2 md:px-0">Saved for later</h2>
          
          {/* Desktop/Tablet Layout Matrix view vs Mobile vertical cards */}
          <div className="flex flex-col md:grid md:grid-cols-4 gap-4 divide-y divide-gray-100 md:divide-y-0">
            {savedItems.map((item, idx) => (
              <div key={idx} className="pt-4 first:pt-0 md:pt-0 flex flex-row md:flex-col items-center md:items-start gap-4 md:gap-3 group">
                
                {/* Product Asset Media */}
                <div className="w-20 h-20 md:w-full md:aspect-square md:bg-gray-50 border border-gray-100 rounded-md flex items-center justify-center p-3 shrink-0 bg-white group-hover:border-gray-200 transition-colors">
                  <img src={item.img} alt={item.title} className="max-w-full max-h-full object-contain mix-blend-multiply" />
                </div>

                {/* Info Text Meta blocks */}
                <div className="flex-1 md:w-full min-w-0 space-y-1">
                  <span className="hidden md:block font-bold text-gray-900 text-base md:text-lg">{item.price}</span>
                  <h3 className="text-sm md:text-base font-medium text-gray-700 md:text-gray-400 leading-snug truncate md:line-clamp-2 md:whitespace-normal" title={item.title}>
                    {item.title}
                  </h3>
                  <span className="md:hidden block text-gray-900 font-bold text-base mt-1">{item.price}</span>
                  
                  {/* Action row switches layout shapes automatically */}
                  <div className="flex items-center gap-2 mt-3 pt-1 md:pt-0">
                    <button className="text-blue-500 border border-blue-200 rounded-md px-3 py-1.5 text-xs font-semibold bg-white hover:bg-blue-50 flex items-center gap-1 shadow-xs shrink-0">
                      🛒 <span className="md:hidden">Move to cart</span><span className="hidden md:inline">Move to cart</span>
                    </button>
                    <button className="md:hidden text-red-500 border border-gray-200 rounded-md px-3 py-1.5 text-xs font-semibold bg-white hover:bg-gray-50 shrink-0">
                      Remove
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>

        {/* --- BOTTOM ADVERTISMENT PROMOTIONAL BANNER (Hidden on Mobile) --- */}
        <div className="hidden md:flex bg-blue-600 rounded-lg mt-6 p-6 md:px-8 flex-col md:flex-row justify-between items-center text-white shadow-md">
          <div className="text-center md:text-left">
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