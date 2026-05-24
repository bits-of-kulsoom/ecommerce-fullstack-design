// src/pages/AdminPanel.jsx
import React, { useState, useRef, useEffect } from 'react';
import { Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

import logo from "../assets/Layout/Brand/logo-colored.png";
import downarrow from "../assets/Layout/HeaderIcons/Vector.png";
import menu from "../assets/Layout/HeaderIcons/menu.png"; // Reusing your existing hamburger icon

import AdminDashboard from '../components/AdminDashboard';
import AdminProductForm from '../components/AdminProductForm';

export default function AdminPanel() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  // Mobile Menu State
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Profile Dropdown State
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

  // Auto-close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const isActive = (path) => location.pathname === path ? 'bg-blue-50 text-blue-600 font-semibold' : 'text-gray-600 hover:bg-gray-50';

  const handleLogout = () => {
    logout();
    setIsProfileDropdownOpen(false);
    navigate('/login');
  };

  if (!user) return null;

  return (
    <div className="flex h-screen bg-gray-100 font-sans antialiased overflow-hidden">
      
      {/* MOBILE OVERLAY BACKDROP */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden transition-opacity"
          onClick={() => setIsMobileMenuOpen(false)}
        ></div>
      )}

      {/* RESPONSIVE SIDEBAR NAVIGATION */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200 flex flex-col transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 ${isMobileMenuOpen ? 'translate-x-0 shadow-xl' : '-translate-x-full'}`}>
        
        {/* Brand Container & Mobile Close Button */}
        <div className="h-16 flex items-center justify-between px-6 border-b border-gray-200 bg-white">
          <div className="flex items-center">
            <Link to="/">
              <img src={logo} alt="Brand" className="h-7 object-contain" />
            </Link>
            <span className="ml-2 px-1.5 py-0.5 text-[10px] font-bold tracking-wider text-blue-700 uppercase bg-blue-100 rounded">Admin</span>
          </div>
          <button className="md:hidden text-gray-500 font-bold text-xl" onClick={() => setIsMobileMenuOpen(false)}>×</button>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          <Link to="/admin" className={`flex items-center px-4 py-2.5 text-sm rounded-md transition ${isActive('/admin')}`}>
            Manage Inventory
          </Link>
          <Link to="/admin/add-product" className={`flex items-center px-4 py-2.5 text-sm rounded-md transition ${isActive('/admin/add-product')}`}>
            Add New Product
          </Link>
        </nav>

        <div className="p-4 border-t border-gray-200 bg-gray-50">
          <button 
            onClick={handleLogout}
            className="w-full bg-white border border-gray-300 text-center py-2 text-sm font-medium text-red-600 rounded-md shadow-sm hover:bg-red-50 transition cursor-pointer"
          >
            Log Out Session
          </button>
        </div>
      </aside>

      {/* SUB-VIEW CONTAINER LAYOUT */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        
        {/* RESPONSIVE TOP NAVBAR */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 md:px-8 flex-shrink-0">
          
          <div className="flex items-center gap-3">
            {/* Mobile Hamburger Button */}
            <button 
              className="md:hidden p-1 text-gray-600 cursor-pointer active:opacity-70"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <img src={menu} alt="menu" className="w-5 h-5" />
            </button>
            
            {/* Hide the long route path on very small screens */}
            <h2 className="hidden sm:block text-sm font-medium text-gray-500">
              Route: <span className="text-gray-800 font-semibold">{location.pathname}</span>
            </h2>
            <h2 className="sm:hidden text-sm font-bold text-gray-800">Admin</h2>
          </div>
          
          {/* Admin Profile Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <div 
              onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
              className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition select-none"
            >
              <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <div className="hidden sm:flex items-center gap-1.5">
                <p className="text-sm font-medium text-gray-700">{user.name}</p>
                <img src={downarrow} className="h-1.5" alt="" />
              </div>
            </div>

            {isProfileDropdownOpen && (
              <div className="absolute right-0 mt-3 w-48 bg-white border border-gray-200 rounded-md shadow-lg py-1 text-sm text-gray-700 z-50 animate-fadeIn">
                <div className="px-4 py-2 border-b border-gray-100 font-medium text-gray-500 text-xs truncate">
                  Admin: {user.email}
                </div>
                <Link to="/profile" onClick={() => setIsProfileDropdownOpen(false)} className="block px-4 py-2 hover:bg-gray-50 text-gray-700 font-medium">
                  My Profile
                </Link>
                <Link to="/" onClick={() => setIsProfileDropdownOpen(false)} className="block px-4 py-2 hover:bg-gray-50 text-blue-600 font-semibold border-t border-gray-100">
                  Return to Storefront
                </Link>
                <button onClick={handleLogout} className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 font-medium cursor-pointer border-t border-gray-100">
                  Sign Out Session
                </button>
              </div>
            )}
          </div>
        </header>

        {/* Dynamic Nested Route Content */}
        <div className="flex-1 overflow-y-auto bg-gray-50 p-4 md:p-8">
          <Routes>
            <Route path="/" element={<AdminDashboard />} />
            <Route path="/add-product" element={<AdminProductForm />} />
            <Route path="/edit-product/:id" element={<AdminProductForm />} />
          </Routes>
        </div>
      </div>

    </div>
  );
}