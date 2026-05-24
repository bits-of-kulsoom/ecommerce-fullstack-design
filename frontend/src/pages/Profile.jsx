// src/pages/Profile.jsx
import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Profile() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  
  // Default tab state
  const [activeTab, setActiveTab] = useState('info');

  // Listen to the URL hash to switch tabs dynamically
  useEffect(() => {
    if (location.hash === '#orders') {
      setActiveTab('orders');
    } else {
      setActiveTab('info');
    }
  }, [location.hash]);

  // Security bounce: if a logged-out user tries to access /profile, kick them to login
  useEffect(() => {
    if (!user) navigate('/login');
  }, [user, navigate]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) return null; // Prevent UI flicker while redirecting

  return (
    <div className="min-h-screen bg-gray-50 py-8 font-sans">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <h1 className="text-2xl font-bold text-gray-900 mb-6">My Account</h1>

        <div className="flex flex-col md:flex-row gap-6">
          
          {/* Sidebar Navigation */}
          <div className="w-full md:w-64 shrink-0">
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
              <div className="p-4 border-b border-gray-200 bg-gray-50 flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold text-lg">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm truncate">{user.name}</p>
                  <p className="text-xs text-gray-500 truncate">{user.email}</p>
                </div>
              </div>
              <nav className="flex flex-col p-2 space-y-1">
                <Link 
                  to="/profile"
                  className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${activeTab === 'info' ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-50'}`}
                >
                  Profile Information
                </Link>
                <Link 
                  to="/profile#orders"
                  className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${activeTab === 'orders' ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-50'}`}
                >
                  My Orders
                </Link>
                <button 
                  onClick={handleLogout}
                  className="px-3 py-2 text-sm font-medium text-left text-red-600 hover:bg-red-50 rounded-md transition-colors mt-4"
                >
                  Sign Out
                </button>
              </nav>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="flex-1">
            <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
              
              {/* TAB: PROFILE INFO */}
              {activeTab === 'info' && (
                <div className="animate-fadeIn">
                  <h2 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-3 mb-5">Personal Details</h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Full Name</label>
                      <p className="text-sm text-gray-800 bg-gray-50 px-3 py-2 rounded border border-gray-200">{user.name}</p>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Email Address</label>
                      <p className="text-sm text-gray-800 bg-gray-50 px-3 py-2 rounded border border-gray-200">{user.email}</p>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Account Role</label>
                      <span className="inline-block px-2.5 py-1 bg-green-100 text-green-700 text-xs font-bold rounded uppercase tracking-wider">
                        {user.role}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB: MY ORDERS */}
              {activeTab === 'orders' && (
                <div className="animate-fadeIn">
                  <h2 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-3 mb-5">Order History</h2>
                  
                  {/* Mock Orders List */}
                  <div className="space-y-4">
                    {[1, 2].map((mockOrder) => (
                      <div key={mockOrder} className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors">
                        <div className="flex justify-between items-center border-b border-gray-100 pb-3 mb-3">
                          <div>
                            <p className="text-xs text-gray-500">Order Placed: <span className="font-semibold text-gray-800">Oct 24, 2023</span></p>
                            <p className="text-xs text-gray-500">Order ID: <span className="font-mono text-gray-800">#ORD-9938{mockOrder}</span></p>
                          </div>
                          <div className="text-right">
                            <span className="px-2 py-1 bg-blue-50 text-blue-600 text-xs font-bold rounded-full">Shipped</span>
                          </div>
                        </div>
                        <div className="flex justify-between items-center">
                          <p className="text-sm font-medium text-gray-800">2 Items</p>
                          <p className="text-sm font-bold text-gray-900">Total: $145.50</p>
                        </div>
                      </div>
                    ))}
                    
                    <div className="text-center py-6 text-sm text-gray-400">
                      You've reached the end of your order history.
                    </div>
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}