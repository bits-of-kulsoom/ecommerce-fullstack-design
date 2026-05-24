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

// Flags
import germanflag from "../assets/Layout1/Image/flags/DE.png";
import flagAE from '../assets/Layout1/Image/flags/AE.png'; 
import flagAU from '../assets/Layout1/Image/flags/AU.png'; 
import flagUS from '../assets/Layout1/Image/flags/US.png'; 
import flagRU from '../assets/Layout1/Image/flags/RU.png'; 
import flagIT from '../assets/Layout1/Image/flags/IT.png'; 
import flagDK from '../assets/Layout1/Image/flags/DK.png'; 
import flagFR from '../assets/Layout1/Image/flags/FR.png'; 
import flagCN from '../assets/Layout1/Image/flags/CN.png'; 
import flagGB from '../assets/Layout1/Image/flags/GB.png'; 

import MobileSidebar from "./MobileSidebar";

const countries = [
  { code: 'US', name: 'United States', flag: flagUS },
  { code: 'DE', name: 'Germany', flag: germanflag },
  { code: 'GB', name: 'Great Britain', flag: flagGB },
  { code: 'AU', name: 'Australia', flag: flagAU },
  { code: 'FR', name: 'France', flag: flagFR },
  { code: 'IT', name: 'Italy', flag: flagIT },
  { code: 'RU', name: 'Russia', flag: flagRU },
  { code: 'DK', name: 'Denmark', flag: flagDK },
  { code: 'CN', name: 'China', flag: flagCN },
  { code: 'AE', name: 'UAE', flag: flagAE },
];

const languages = ['English, USD', 'Deutsch, EUR', 'Français, EUR', 'Español, EUR', '中文, CNY'];

export default function Header() {
  const navigate = useNavigate();
  const { user, logout, isAdmin } = useAuth();
  const { getCartCount } = useCart();

  // Menus State
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [isCountryMenuOpen, setIsCountryMenuOpen] = useState(false);
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  
  // Selection State
  const [selectedCountry, setSelectedCountry] = useState(countries[1]); // Default DE
  const [selectedLang, setSelectedLang] = useState(languages[0]);

  // Search State
  const [searchTerm, setSearchTerm] = useState('');
  const [searchCategory, setSearchCategory] = useState('');

  const dropdownRef = useRef(null);
  const countryRef = useRef(null);
  const langRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) setIsProfileDropdownOpen(false);
      if (countryRef.current && !countryRef.current.contains(event.target)) setIsCountryMenuOpen(false);
      if (langRef.current && !langRef.current.contains(event.target)) setIsLangMenuOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogoutClick = () => {
    logout();
    setIsProfileDropdownOpen(false);
    navigate('/login');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchTerm.trim()) params.append('keyword', searchTerm.trim());
    if (searchCategory && searchCategory !== 'all') params.append('category', searchCategory);
    
    navigate(`/products?${params.toString()}`);
  };

 return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm font-sans">
      <MobileSidebar isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
      
      {/* FIX 1: Added 'relative z-50' to the main top container 
        so everything in this row (including the profile dropdown) floats ABOVE the bottom strip 
      */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-4 relative z-50">
        
        {/* Mobile Hamburger & Logo */}
        <div className="flex items-center gap-4 shrink-0">
          <button onClick={() => setIsMobileMenuOpen(true)} className="md:hidden text-gray-600 cursor-pointer">
            <img src={menu} alt="menu" />
          </button>
          <Link to="/" className="flex items-center">
            <img src={logo} alt="logo" className="h-9 w-auto object-contain" />
          </Link>
        </div>

        {/* Desktop Search Bar */}
        <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-2xl mx-4 border border-blue-500 rounded-md overflow-hidden">
          <input 
            type="text" 
            placeholder="Search products..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 px-4 py-2 outline-none text-sm text-gray-800" 
          />
          <select 
            value={searchCategory}
            onChange={(e) => setSearchCategory(e.target.value)}
            className="bg-gray-100 border-l border-gray-300 px-4 outline-none text-sm text-gray-600 cursor-pointer capitalize"
          >
            <option value="all">All category</option>
            <option value="tech">Tech</option>
            <option value="furniture">Furniture</option>
            <option value="clothing">Clothing</option>
            <option value="cosmetics">Cosmetics</option>
            <option value="other">Other</option>
          </select>
          <button type="submit" className="bg-blue-500 text-white px-6 py-2 font-medium text-sm hover:bg-blue-600 transition-colors cursor-pointer">
            Search
          </button>
        </form>

        {/* Action Icons */}
        <div className="flex items-center gap-5 md:gap-6 text-gray-500 text-[11px] font-medium shrink-0">
          {/* PROFILE CONTROL */}
          <div className="relative" ref={dropdownRef}>
            {user ? (
              <div onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)} className="hidden md:flex flex-col items-center gap-1 cursor-pointer hover:text-blue-500 transition-colors select-none">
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

            {/* Profile Dropdown sits safely inside the new z-50 top wrapper */}
            {isProfileDropdownOpen && user && (
              <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg py-1 text-sm text-gray-700 z-50 animate-fadeIn">
                <div className="px-4 py-2 border-b border-gray-100 font-medium text-gray-500 text-xs truncate">Account: {user.email}</div>
                <Link to="/profile" onClick={() => setIsProfileDropdownOpen(false)} className="block px-4 py-2 hover:bg-gray-50 text-gray-700 font-medium">My Profile</Link>
                {isAdmin && <Link to="/admin" onClick={() => setIsProfileDropdownOpen(false)} className="block px-4 py-2 hover:bg-gray-50 text-blue-600 font-semibold border-t border-gray-100">Admin Control Panel</Link>}
                <button onClick={handleLogoutClick} className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 font-medium cursor-pointer border-t border-gray-100">Sign Out Session</button>
              </div>
            )}
          </div>
          
          <Link to="/profile#orders" className="hidden md:flex flex-col items-center gap-1 cursor-pointer hover:text-blue-500 transition-colors">
            <img src={heart} alt="orders" className="w-5 h-5 object-contain" />
            <span>Orders</span>
          </Link>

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
          
          <div onClick={() => user ? navigate('/profile') : navigate('/login')} className="md:hidden cursor-pointer flex items-center">
            <img src={profile} alt="profile" className="w-6 h-6 object-contain" />
          </div>
        </div>
      </div>

      {/* Mobile Search Bar */}
      <div className="md:hidden px-4 pb-4">
        <form onSubmit={handleSearch} className="relative border border-gray-300 rounded-md bg-gray-100 p-2 flex items-center">
          <svg className="w-5 h-5 text-gray-400 mr-2 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
          </svg>
          <input 
            type="text" 
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-transparent outline-none flex-1 text-sm text-gray-800" 
          />
        </form>
      </div>

      {/* FIX 2: Added 'relative z-40' to the sub category strip wrapper.
        Now it respects the top bar's z-50 priority, while still staying above page content.
      */}
      <div className="border-t border-gray-200 relative z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex gap-6 py-2.5 text-sm text-gray-600 items-center relative">
          
          {/* Links Container with horizontal scrolling capability */}
          <div className="flex gap-6 overflow-x-auto whitespace-nowrap hide-scrollbar flex-1 items-center pr-4">
            <Link to="/products" className="font-medium text-gray-800 hover:text-blue-600 transition-colors flex gap-1 items-center">
              <img className="hidden md:block h-3 w-3" src={menu} alt="" /> All category
            </Link>
            <Link to="/products" className="hover:text-blue-600 transition-colors">Hot offers</Link>
            <Link to="/products" className="hover:text-blue-600 transition-colors">Gift boxes</Link>
            <Link to="/products" className="hover:text-blue-600 transition-colors">Projects</Link>
            <Link to="/products" className="hover:text-blue-600 transition-colors">Menu item</Link>
            <a href="https://www.amazon.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition-colors">Help</a>
          </div>
          
          {/* Right Aligned Interactive Actions */}
          <div className="hidden md:flex items-center gap-6 shrink-0 relative z-50">
            
            {/* Language Dropdown Container */}
            <div className="relative" ref={langRef}>
              <div 
                onClick={() => setIsLangMenuOpen(!isLangMenuOpen)} 
                className="flex hover:text-blue-600 transition-colors gap-1 items-center cursor-pointer select-none py-1"
              >
                {selectedLang} <img src={downarrow} className="h-1.5" alt="" />
              </div>
              {isLangMenuOpen && (
                <div className="absolute right-0 top-full mt-1 w-36 bg-white border border-gray-200 rounded-md shadow-xl py-1 z-50 pointer-events-auto">
                  {languages.map(lang => (
                    <div 
                      key={lang} 
                      onClick={() => { setSelectedLang(lang); setIsLangMenuOpen(false); }} 
                      className="px-4 py-2 hover:bg-gray-50 cursor-pointer text-gray-700 text-xs font-medium transition-colors"
                    >
                      {lang}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Country Dropdown Container */}
            <div className="relative" ref={countryRef}>
              <div 
                onClick={() => setIsCountryMenuOpen(!isCountryMenuOpen)} 
                className="flex hover:text-blue-600 transition-colors items-center gap-1 cursor-pointer select-none py-1"
              >
                Ship to <img src={selectedCountry.flag} className="w-[19px] h-[13px] border border-gray-200 object-cover" alt={selectedCountry.code} /> <img src={downarrow} className="h-1.5" alt="" />
              </div>
              {isCountryMenuOpen && (
                <div className="absolute right-0 top-full mt-1 w-48 bg-white border border-gray-200 rounded-md shadow-xl py-1 z-50 max-h-64 overflow-y-auto pointer-events-auto">
                  {countries.map(country => (
                    <div 
                      key={country.code} 
                      onClick={() => { setSelectedCountry(country); setIsCountryMenuOpen(false); }} 
                      className="flex items-center gap-2 px-4 py-2 hover:bg-gray-50 cursor-pointer text-gray-700 text-xs font-medium transition-colors"
                    >
                      <img src={country.flag} className="w-[19px] h-[13px] border border-gray-200 object-cover" alt={country.code} />
                      <span>{country.name}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        </div>
      </div>
    </header>
  );
}