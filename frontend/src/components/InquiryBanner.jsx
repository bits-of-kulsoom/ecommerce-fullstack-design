import React from 'react';
import bluebackground from '../assets/Image/backgrounds/bluebackground.png';

export default function InquiryBanner() {
  return (
    <div 
      className="rounded-lg overflow-hidden flex flex-col md:flex-row relative bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${bluebackground})` }}
    >
      {/* Visual Overlay: Blends the background image with a subtle tint for contrast */}
      <div className="absolute inset-0 bg-linear-to-r from-blue-700/30 to-blue-600/10 z-0"></div>
      
      {/* Left Text Content */}
      <div className="p-6 md:p-10 flex-1 z-10 text-white flex flex-col ">
        <h2 className="text-xl md:text-3xl font-semibold md:leading-tight mb-2">
          An easy way to send requests to all suppliers 
        </h2>
        <p className="hidden md:block text-blue-100 text-sm mt-3 w-2/3">
          Post your inquiry and get competitive quotes from multiple suppliers in one go.
        </p>
        <button className="md:hidden mt-4 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 w-max rounded font-medium border border-transparent shadow text-sm transition-colors">
          Send inquiry
        </button>
      </div>

      {/* Desktop Form Card */}
      <div className="hidden md:block z-10 p-6 md:p-8 w-[450px]">
         <div className="bg-white rounded-lg p-5 shadow-lg">
            <h3 className="font-bold text-gray-800 text-lg mb-4">Send quote to suppliers</h3>
            <input type="text" placeholder="What item you need?" className="w-full border border-gray-300 rounded-md p-2.5 mb-3 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" />
            <textarea placeholder="Type more details" className="w-full border border-gray-300 rounded-md p-2.5 mb-3 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 h-20 resize-none"></textarea>
            <div className="flex gap-2 mb-4">
              <input type="text" placeholder="Quantity" className="flex-1 border border-gray-300 rounded-md p-2.5 text-sm outline-none focus:border-blue-500" />
              <select className="border border-gray-300 rounded-md p-2.5 text-sm outline-none bg-white focus:border-blue-500">
                <option>Pcs</option>
              </select>
            </div>
            <button className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2.5 rounded-md font-medium text-sm transition-colors">
              Send inquiry
            </button>
         </div>
      </div>
    </div>
  );
}