// src/components/MobileSidebar.jsx
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function MobileSidebar({ isOpen, onClose }) {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleAction = (path) => {
    onClose();
    navigate(path);
  };

  const handleMobileLogout = () => {
    logout();
    onClose();
    navigate('/login');
  };

  return (
    <div className="fixed inset-0 z-50 flex md:hidden font-sans">
      {/* Dark backdrop overlay overlay skin curtain click closer */}
      <div className="fixed inset-0 bg-black/40 transition-opacity" onClick={onClose}></div>

      {/* Drawer Body panel */}
      <div className="relative w-72 max-w-xs bg-white h-full flex flex-col z-10 shadow-xl animate-slideRight">
        
        {/* User Identity Header Card layout */}
        <div className="bg-gray-100 p-5 border-b border-gray-200 flex flex-col gap-3 relative">
          <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 text-lg font-bold">×</button>
          
          <div className="w-11 h-11 rounded-full bg-gray-300 flex items-center justify-center text-gray-500">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5-4-8-4z"/>
            </svg>
          </div>

          <div className="text-sm font-medium text-gray-800">
            {user ? (
              <div>
                <p className="font-bold text-gray-900">Welcome, {user.name}</p>
                {isAdmin && (
                  <button onClick={() => handleAction('/admin')} className="text-xs text-blue-600 font-semibold mt-1 block underline">
                    Admin Panel
                  </button>
                )}
              </div>
            ) : (
              <div className="text-gray-600">
                <button onClick={() => handleAction('/login')} className="hover:text-blue-600 font-semibold">Sign in</button>
                <span className="mx-2 text-gray-300">|</span>
                <button onClick={() => handleAction('/login')} className="hover:text-blue-600 font-semibold">Register</button>
              </div>
            )}
          </div>
        </div>

        {/* Action Routes menu items */}
        <nav className="flex-1 overflow-y-auto px-4 py-4 text-gray-700 text-sm font-medium space-y-3">
          <button onClick={() => handleAction('/')} className="w-full text-left py-2 px-3 hover:bg-gray-50 rounded flex items-center gap-3">
            <span>🏠 Home Page</span>
          </button>
          <button onClick={() => handleAction('/products')} className="w-full text-left py-2 px-3 hover:bg-gray-50 rounded flex items-center gap-3">
            <span>🗂️ Categories Inventory</span>
          </button>
          <button onClick={() => handleAction('/cart')} className="w-full text-left py-2 px-3 hover:bg-gray-50 rounded flex items-center gap-3">
            <span>🛒 Shopping Cart Checkout</span>
          </button>

          <div className="border-t border-gray-100 my-2 pt-2"></div>

          <div className="px-3 py-1.5 text-xs font-semibold text-gray-400 uppercase">Information</div>
          <a href="#" className="block py-2 px-3 hover:bg-gray-50 rounded text-gray-600 text-xs">User agreement policy</a>
          <a href="#" className="block py-2 px-3 hover:bg-gray-50 rounded text-gray-600 text-xs">Privacy protection terms</a>
        </nav>

        {/* Dynamic Mobile Session Closer Anchor */}
        {user && (
          <div className="p-4 border-t border-gray-100 bg-gray-50">
            <button 
              onClick={handleMobileLogout}
              className="w-full bg-red-50 text-red-600 text-center py-2 text-xs font-semibold rounded"
            >
              Log Out Session
            </button>
          </div>
        )}
      </div>
    </div>
  );
}