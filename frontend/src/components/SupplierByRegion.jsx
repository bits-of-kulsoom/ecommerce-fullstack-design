import React from 'react';

// --- Flag Asset Imports ---
import flagAE from '../assets/Layout1/Image/flags/AE.png'; // Arabic Emirates (UAE)
import flagAU from '../assets/Layout1/Image/flags/AU.png'; // Australia
import flagUS from '../assets/Layout1/Image/flags/US.png'; // United States
import flagRU from '../assets/Layout1/Image/flags/RU.png'; // Russia
import flagIT from '../assets/Layout1/Image/flags/IT.png'; // Italy
import flagDK from '../assets/Layout1/Image/flags/DK.png'; // Denmark
import flagFR from '../assets/Layout1/Image/flags/FR.png'; // France
import flagAE2 from '../assets/Layout1/Image/flags/AE.png'; // Arabic Emirates (Repeated in design row 2)
import flagCN from '../assets/Layout1/Image/flags/CN.png'; // China
import flagGB from '../assets/Layout1/Image/flags/GB.png'; // Great Britain

export default function SuppliersByRegion() {
  // All 10 specific countries extracted exactly as they appear left-to-right, row-by-row in your design
  const regions = [
    { name: 'Arabic Emirates', site: 'shopname.ae', flag: flagAE },
    { name: 'Australia', site: 'shopname.com.au', flag: flagAU },
    { name: 'United States', site: 'shopname.com', flag: flagUS },
    { name: 'Russia', site: 'shopname.ru', flag: flagRU },
    { name: 'Italy', site: 'shopname.it', flag: flagIT },
    { name: 'Denmark', site: 'shopname.dk', flag: flagDK },
    { name: 'France', site: 'shopname.fr', flag: flagFR },
    { name: 'Arabic Emirates', site: 'shopname.ae', flag: flagAE2 },
    { name: 'China', site: 'shopname.com.cn', flag: flagCN },
    { name: 'Great Britain', site: 'shopname.co.uk', flag: flagGB },
  ];

  return (
    <section className="space-y-4 pt-4 pb-2">
      {/* Section Title Heading */}
      <h3 className="font-semibold text-gray-900 text-lg md:text-xl tracking-tight px-1 md:px-0">
        Suppliers by region
      </h3>

      {/* Grid Layout: 2 columns on mobile viewports, 3-4 on tablet sizes, and 5 columns on widescreen desktop screens */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-y-4 gap-x-6">
        {regions.map((region, idx) => (
          <div 
            key={idx} 
            className="flex items-center gap-3 cursor-pointer p-1 rounded hover:bg-gray-100 transition-colors duration-150 group"
          >
            {/* Flag Graphic Frame */}
            <div className="w-6 h-5 flex items-center justify-center shrink-0 shadow-xs border border-gray-100 rounded-sm overflow-hidden bg-gray-50">
              <img 
                src={region.flag} 
                alt={`${region.name} flag`} 
                className="w-full h-full object-cover"
              />
            </div>

            {/* Country Identity Labels */}
            <div className="flex flex-col min-w-0">
              <span className="text-sm font-normal text-gray-800 leading-tight group-hover:text-blue-600 transition-colors truncate">
                {region.name}
              </span>
              <span className="text-xs text-gray-400 font-light mt-0.5 truncate">
                {region.site}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}