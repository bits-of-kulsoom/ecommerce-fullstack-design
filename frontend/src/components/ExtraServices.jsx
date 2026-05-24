import React from 'react';

// --- Extra Services Background Image Imports ---
import serviceImg1 from '../assets/Image/backgrounds/sourcefromindustry.png';
import serviceImg2 from '../assets/Image/backgrounds/customizeproducts.png';   
import serviceImg3 from '../assets/Image/backgrounds/fastshipping.png';    
import serviceImg4 from '../assets/Image/backgrounds/productmonitoring.png';   

export default function ExtraServices() {
  const services = [
    {
      title: 'Source from Industry Hubs',
      img: serviceImg1,
      icon: '🔍',
      iconBg: 'bg-blue-50'
    },
    {
      title: 'Customize Your Products',
      img: serviceImg2,
      icon: '📦',
      iconBg: 'bg-blue-50'
    },
    {
      title: 'Fast, reliable shipping by ocean or air',
      img: serviceImg3,
      icon: '🚀', // Matches the flying airplane / fast shipping indicator arrow from the design
      iconBg: 'bg-blue-50'
    },
    {
      title: 'Product monitoring and inspection',
      img: serviceImg4,
      icon: '🛡️', // Matches the security/monitoring shield icon from the design
      iconBg: 'bg-blue-50'
    },
  ];

  return (
    <section className="space-y-4 pt-4">
      {/* Section Header Heading */}
      <h3 className="font-semibold text-gray-900 text-lg md:text-xl tracking-tight px-1 md:px-0">
        Our extra services
      </h3>

      {/* Grid Layout: 1 column on mobile devices, 2 on tablets, 4 on desktop widescreen viewports */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {services.map((service, idx) => (
          <div 
            key={idx} 
            className="bg-white border border-gray-200 rounded-lg overflow-hidden flex flex-col cursor-pointer hover:shadow-md transition-shadow duration-200 group"
          >
            {/* Top Row Visual Frame with background cover image and dimming layer */}
            <div 
              className="h-32 w-full bg-cover bg-center bg-no-repeat relative"
              style={{ backgroundImage: `url(${service.img})` }}
            >
              {/* Dark overlay mask layer to mimic Figma image blending style */}
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors duration-200"></div>
            </div>

            {/* Bottom Info Bar Section with Seam Floating Icon */}
            <div className="p-4 pt-6 relative bg-white flex-1 flex flex-col justify-center">
              
              {/* Floating Action Badge Icon - Positions exactly centered on the frame line split */}
              <div className={`absolute -top-5 right-6 w-10 h-10 rounded-full border border-gray-200 shadow-sm flex items-center justify-center text-sm ${service.iconBg} shrink-0 z-10 font-bold`}>
                {service.icon}
              </div>

              {/* Text Description Label */}
              <p className="text-sm font-medium text-gray-800 leading-snug pr-8">
                {service.title}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}