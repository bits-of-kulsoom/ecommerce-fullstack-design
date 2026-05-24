import React from 'react';

import appstore from '../assets/Layout/Misc/applestore.png'
import googleplay from '../assets/Layout/Misc/googleplay.png'
import logo from "../assets/Layout/Brand/logo-colored.png";
import insta from '../assets/Layout/FooterIcon/insta.png'
import facebook from '../assets/Layout/FooterIcon/facebook.png'
import twitter from '../assets/Layout/FooterIcon/twitter.png'
import youtube from '../assets/Layout/FooterIcon/youtube.png'
import linkedIn from '../assets/Layout/FooterIcon/linkedin.png'
import uparrow from "../assets/Layout/HeaderIcons/Vector2.png";
import flagUS from '../assets/Layout1/Image/flags/US.png'; 

export default function Footer() {
  return (
    <footer className="bg-white mt-8 border-t border-gray-200">
      {/* Newsletter Section */}
      <div className="bg-gray-100 py-10 text-center">
        <h3 className="font-bold text-gray-800 text-xl mb-2">Subscribe on our newsletter</h3>
        <p className="text-gray-500 text-sm mb-6 px-4">
          Get daily news on upcoming offers from many suppliers all over the world
        </p>
        <div className="flex justify-center max-w-sm mx-auto px-4">
          <div className="flex w-full bg-white border border-gray-300 rounded-md overflow-hidden focus-within:ring-1 focus-within:ring-blue-500">
            <span className="pl-3 py-2 text-gray-400 flex items-center">✉️</span>
            <input 
              type="email" 
              placeholder="Email" 
              className="flex-1 px-3 py-2 outline-none text-sm" 
            />
            <button className="bg-blue-500 text-white px-4 py-2 text-sm font-medium hover:bg-blue-600 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer Content Block */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* On desktop, this forces EVERY single column to live on one unified row without splitting */}
        <div className="flex flex-col md:flex-row md:justify-between items-start gap-8 md:gap-4">
          
          {/* 1. Brand Info Column */}
          <div className="w-full md:w-64 shrink-0">
            <div className="flex items-center mb-4">
              <img src={logo} alt="logo" className="h-9 w-auto object-contain" />
            </div>
            <p className="text-gray-500 text-sm mb-4 leading-relaxed pr-2">
              Best information about the company goes here but now lorem ipsum is
            </p>
            {/* Social Icons Row */}
            <div className="flex items-center gap-3">
              <img src={facebook} alt="facebook" className="w-5 h-5 object-contain cursor-pointer hover:opacity-80 transition-opacity" />
              <img src={twitter} alt="twitter" className="w-5 h-5 object-contain cursor-pointer hover:opacity-80 transition-opacity" />
              <img src={linkedIn} alt="linkedIn" className="w-5 h-5 object-contain cursor-pointer hover:opacity-80 transition-opacity" />
              <img src={insta} alt="insta" className="w-5 h-5 object-contain cursor-pointer hover:opacity-80 transition-opacity" />
              <img src={youtube} alt="youtube" className="w-5 h-5 object-contain cursor-pointer hover:opacity-80 transition-opacity" />
            </div>
          </div>

          {/* 2. Link Column: About */}
          <div className="shrink-0">
            <h4 className="font-bold text-gray-800 mb-4 text-sm tracking-tight">About</h4>
            <ul className="text-gray-500 text-sm space-y-2.5">
              <li className="cursor-pointer hover:text-blue-600 transition-colors">About Us</li>
              <li className="cursor-pointer hover:text-blue-600 transition-colors">Find store</li>
              <li className="cursor-pointer hover:text-blue-600 transition-colors">Categories</li>
              <li className="cursor-pointer hover:text-blue-600 transition-colors">Blogs</li>
            </ul>
          </div>
          
          {/* 3. Link Column: Partnership */}
          <div className="shrink-0">
            <h4 className="font-bold text-gray-800 mb-4 text-sm tracking-tight">Partnership</h4>
            <ul className="text-gray-500 text-sm space-y-2.5">
              <li className="cursor-pointer hover:text-blue-600 transition-colors">About Us</li>
              <li className="cursor-pointer hover:text-blue-600 transition-colors">Find store</li>
              <li className="cursor-pointer hover:text-blue-600 transition-colors">Categories</li>
              <li className="cursor-pointer hover:text-blue-600 transition-colors">Blogs</li>
            </ul>
          </div>
          
          {/* 4. Link Column: Information */}
          <div className="shrink-0">
            <h4 className="font-bold text-gray-800 mb-4 text-sm tracking-tight">Information</h4>
            <ul className="text-gray-500 text-sm space-y-2.5">
              <li className="cursor-pointer hover:text-blue-600 transition-colors">Help Center</li>
              <li className="cursor-pointer hover:text-blue-600 transition-colors">Money Refund</li>
              <li className="cursor-pointer hover:text-blue-600 transition-colors">Shipping</li>
              <li className="cursor-pointer hover:text-blue-600 transition-colors">Contact us</li>
            </ul>
          </div>
          
          {/* 5. Link Column: For Users */}
          <div className="shrink-0">
            <h4 className="font-bold text-gray-800 mb-4 text-sm tracking-tight">For users</h4>
            <ul className="text-gray-500 text-sm space-y-2.5">
              <li className="cursor-pointer hover:text-blue-600 transition-colors">Login</li>
              <li className="cursor-pointer hover:text-blue-600 transition-colors">Register</li>
              <li className="cursor-pointer hover:text-blue-600 transition-colors">Settings</li>
              <li className="cursor-pointer hover:text-blue-600 transition-colors">My Orders</li>
            </ul>
          </div>
          
          {/* 6. App Download Column */}
          <div className="w-full md:w-auto shrink-0">
             <h4 className="font-bold text-gray-800 mb-4 text-sm tracking-tight">Get app</h4>
             <div className="flex flex-row md:flex-col gap-2.5">
                <img 
                  src={appstore} 
                  alt="Download on the App Store" 
                  className="h-10 w-auto object-contain cursor-pointer active:opacity-80 transition-opacity" 
                />
                <img 
                  src={googleplay} 
                  alt="Get it on Google Play" 
                  className="h-10 w-auto object-contain cursor-pointer active:opacity-80 transition-opacity" 
                />
             </div>
          </div>

        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="bg-gray-200 py-4 border-t border-gray-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center text-sm text-gray-600 gap-4 sm:gap-0">
          <p>© 2023 Ecommerce.</p>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 cursor-pointer hover:text-gray-900 transition-colors select-none">
              <img src={flagUS} alt="us flag" className="w-5 h-3.5 object-cover rounded-xs shadow-xs" />
              <span>English</span>
              <img src={uparrow} alt="chevron" className="w-2.5 h-2.5 object-contain ml-0.5" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}