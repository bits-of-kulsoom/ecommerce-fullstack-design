// src/components/Header.jsx
import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

// Global context hooks
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

import logo from "../assets/Layout/Brand/logo-colored.png";
import heart from "../assets/Layout/HeaderIcons/heart.png";
import cart from "../assets/Layout/HeaderIcons/cart.png";
import profile from "../assets/Layout/HeaderIcons/profile.png";
import menu from "../assets/Layout/HeaderIcons/menu.png";
import downarrow from "../assets/Layout/HeaderIcons/Vector.png";
import germanflag from "../assets/Layout1/Image/flags/DE.png";

import MobileSidebar from "./MobileSidebar";

export default function Header() {
  const navigate = useNavigate();
  const { user, logout, isAdmin } = useAuth();
  const { getCartCount } = useCart();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsProfileDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogoutClick = () => {
    logout();
    setIsProfileDropdownOpen(false);
    navigate('/login');
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm font-sans">
      <MobileSidebar 
        isOpen={isMobileMenuOpen} 
        onClose={() => setIsMobileMenuOpen(false)} 
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-4">

        {/* Mobile Hamburger & Logo */}
        <div className="flex items-center gap-4 shrink-0">
          <button 
            onClick={() => setIsMobileMenuOpen(true)}
            className="md:hidden text-gray-600 focus:outline-none cursor-pointer active:opacity-70"
          >
            <img src={menu} alt="menu" />
          </button>
          <Link to="/" className="flex items-center">
            <img src={logo} alt="logo" className="h-9 w-auto object-contain" />
          </Link>
        </div>

        {/* Desktop Search Bar */}
        <div className="hidden md:flex flex-1 max-w-2xl mx-4 border border-blue-500 rounded-md overflow-hidden">
          <input 
            type="text" 
            placeholder="Search products..." 
            className="flex-1 px-4 py-2 outline-none text-sm text-gray-800" 
          />
          <select className="bg-gray-100 border-l border-gray-300 px-4 outline-none text-sm text-gray-600 cursor-pointer">
            <option>All category</option>
          </select>
          <button className="bg-blue-500 text-white px-6 py-2 font-medium text-sm hover:bg-blue-600 transition-colors shrink-0 cursor-pointer">
            Search
          </button>
        </div>

        {/* Action Icons (Profile, Orders, Cart) */}
        <div className="flex items-center gap-5 md:gap-6 text-gray-500 text-[11px] font-medium shrink-0">
          
          {/* PROFILE CONTROL / DROPDOWN ANCHOR */}
          <div className="relative" ref={dropdownRef}>
            {user ? (
              <div 
                onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                className="hidden md:flex flex-col items-center gap-1 cursor-pointer hover:text-blue-500 transition-colors select-none"
              >
                <img src={profile} alt="profile" className="w-5 h-5 object-contain" />
                <span className="max-w-[75px] truncate text-gray-800 font-semibold flex items-center gap-0.5">
                  Hi, {user.name.split(' ')[0]} <img src={downarrow} className="h-1.5 ml-0.5" alt="" />
                </span>
              </div>
            ) : (
              <Link to="/login" className="hidden md:flex flex-col items-center gap-1 cursor-pointer hover:text-blue-500 transition-colors">
                <img src={profile} alt="profile" className="w-5 h-5 object-contain" />
                <span>Sign in</span>
              </Link>
            )}

            {isProfileDropdownOpen && user && (
              <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg py-1 text-sm text-gray-700 z-50 animate-fadeIn">
                <div className="px-4 py-2 border-b border-gray-100 font-medium text-gray-500 text-xs truncate">
                  Account: {user.email}
                </div>
                {/* Fixed Profile Link */}
                <Link 
                  to="/profile" 
                  onClick={() => setIsProfileDropdownOpen(false)}
                  className="block px-4 py-2 hover:bg-gray-50 text-gray-700 font-medium"
                >
                  My Profile
                </Link>
                {isAdmin && (
                  <Link 
                    to="/admin" 
                    onClick={() => setIsProfileDropdownOpen(false)}
                    className="block px-4 py-2 hover:bg-gray-50 text-blue-600 font-semibold border-t border-gray-100"
                  >
                    Admin Control Panel
                  </Link>
                )}
                <button 
                  onClick={handleLogoutClick}
                  className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 font-medium cursor-pointer border-t border-gray-100"
                >
                  Sign Out Session
                </button>
              </div>
            )}
          </div>
          
          {/* UPDATED: ORDERS NAVIGATION ROUTE LINK */}
          <Link to="/profile#orders" className="hidden md:flex flex-col items-center gap-1 cursor-pointer hover:text-blue-500 transition-colors">
            <img src={heart} alt="orders" className="w-5 h-5 object-contain" />
            <span>Orders</span>
          </Link>

          {/* MY SHOPPING CART BADGE OVERLAY ROUTE LINK */}
          <Link to="/cart" className="flex flex-col items-center gap-1 cursor-pointer hover:text-blue-500 transition-colors relative">
            <div className="relative">
              <img src={cart} alt="cart" className="w-5 h-5 object-contain" />
              {getCartCount() > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center animate-pulse">
                  {getCartCount()}
                </span>
              )}
            </div>
            <span className="hidden md:block">My cart</span>
          </Link>
          
          {/* MOBILE PROFILE INTERACTION HANDLER */}
          <div 
            onClick={() => user ? navigate('/profile') : navigate('/login')}
            className="md:hidden cursor-pointer flex items-center"
          >
            <img src={profile} alt="profile" className="w-6 h-6 object-contain" />
          </div>

        </div>
      </div>

      {/* Mobile Search Bar Component block */}
      <div className="md:hidden px-4 pb-4">
        <div className="relative border border-gray-300 rounded-md bg-gray-100 p-2 flex items-center">
          <svg className="w-5 h-5 text-gray-400 mr-2 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
          </svg>
          <input 
            type="text" 
            placeholder="Search products..." 
            className="bg-transparent outline-none flex-1 text-sm text-gray-800" 
          />
        </div>
      </div>

      {/* Sub Category Strip Menu Bar links */}
      <div className="border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex gap-6 overflow-x-auto py-2.5 text-sm text-gray-600 whitespace-nowrap hide-scrollbar">
          <Link to="/products" className="font-medium text-gray-800 hover:text-blue-600 transition-colors flex gap-1 items-center">
            <img className="hidden md:block h-3 w-3" src={menu} alt="" /> All category
          </Link>
          <a href="#" className="hover:text-blue-600 transition-colors">Hot offers</a>
          <a href="#" className="hover:text-blue-600 transition-colors">Gift boxes</a>
          <a href="#" className="hover:text-blue-600 transition-colors">Projects</a>
          <a href="#" className="hover:text-blue-600 transition-colors">Menu item</a>
          <a href="#" className="hover:text-blue-600 transition-colors">Help</a>
          
          <div className="hidden md:block flex-1"></div>
          
          <div className="hidden md:flex hover:text-blue-600 transition-colors gap-1 items-center cursor-pointer select-none">
            English, USD <img src={downarrow} className="h-1.5" alt="" />
          </div>
          <div className="hidden md:flex hover:text-blue-600 transition-colors items-center gap-1 cursor-pointer select-none">
            Ship to <img src={germanflag} className="w-[19px] h-[13px] border border-gray-200" alt="DE" /> <img src={downarrow} className="h-1.5" alt="" />
          </div>
        </div>
      </div>
    </header>
  );
}