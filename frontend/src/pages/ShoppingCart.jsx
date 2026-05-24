// src/pages/ShoppingCart.jsx
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function ShoppingCart() {
  const navigate = useNavigate();
  
  // 👉 FIX: Added the missing state for your saved items!
  const [savedItems, setSavedItems] = useState([]);

  // Destructure with safety fallbacks
  const { 
    cart = [], 
    removeFromCart = () => {}, 
    updateQuantity = () => {}, 
    clearCart = () => {} 
  } = useCart() || {};

  // Safe math calculations
  const subtotal = cart.reduce((sum, item) => sum + ((item?.price || 0) * (item?.qty || 1)), 0);
  const tax = subtotal * 0.05; 
  const total = subtotal + tax;

  // Fetch some generic items to simulate "saved for later" from live db
  useEffect(() => {
    const fetchSavedItems = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/products?limit=4`);
        const data = await res.json();
        if (data.success) {
          setSavedItems(data.products);
        }
      } catch (error) {
        console.error("Failed to fetch saved items:", error);
      }
    };
    fetchSavedItems();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans pb-10">
      <main className="max-w-7xl mx-auto px-0 md:px-4 sm:px-6 lg:px-8 py-6">
        
        <h1 className="text-xl md:text-2xl font-bold text-gray-900 mb-6 px-4 md:px-0">My cart ({cart.length})</h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          <div className="lg:col-span-8 xl:col-span-9 space-y-4">
            <div className="bg-white border-y md:border border-gray-200 md:rounded-lg p-4 md:p-5 shadow-sm">
              
              {cart.length === 0 ? (
                <div className="py-10 text-center text-gray-500">
                  <p className="mb-4">your cart is currently empty.</p>
                  <Link to="/products" className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition">browse products</Link>
                </div>
              ) : (
                <div className="divide-y divide-gray-200">
                  {cart.map((item) => (
                    <div key={item.id} className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row gap-4 relative">
                      
                      <div className="w-20 h-20 border border-gray-100 rounded-md p-1 flex items-center justify-center shrink-0 mx-auto sm:mx-0 bg-white">
                        <img src={item.img} alt={item.title} className="max-w-full max-h-full object-contain mix-blend-multiply" />
                      </div>

                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm md:text-base font-medium text-gray-800 leading-snug pr-6 sm:pr-24 line-clamp-2">
                          <Link to={`/product/${item.id}`} className="hover:text-blue-600 transition-colors">{item.title}</Link>
                        </h3>
                        <p className="text-xs md:text-sm text-gray-400 mt-1">Seller: {item.seller}</p>
                        
                        <div className="hidden sm:flex items-center gap-2 mt-3">
                          <button onClick={() => removeFromCart(item.id)} className="text-red-500 border border-gray-200 rounded px-2.5 py-1 text-xs font-medium bg-white hover:bg-gray-50 cursor-pointer">Remove</button>
                        </div>
                      </div>

                      <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-start gap-4 shrink-0 border-t sm:border-t-0 pt-3 sm:pt-0 border-gray-100">
                        
                        <div className="sm:hidden flex border border-gray-300 rounded overflow-hidden h-9 bg-white items-center shadow-xs">
                          <button onClick={() => updateQuantity(item.id, Math.max(1, item.qty - 1))} className="px-3 text-gray-500 text-lg hover:bg-gray-50 font-medium cursor-pointer">-</button>
                          <div className="px-4 text-sm font-semibold text-gray-800 border-x border-gray-300 h-full flex items-center">{item.qty}</div>
                          <button onClick={() => updateQuantity(item.id, item.qty + 1)} className="px-3 text-gray-500 text-lg hover:bg-gray-50 font-medium cursor-pointer">+</button>
                        </div>

                        <div className="hidden sm:block">
                          <select 
                            value={item.qty} 
                            onChange={(e) => updateQuantity(item.id, Number(e.target.value))}
                            className="border border-gray-300 rounded px-2 py-1 text-sm bg-white text-gray-700 focus:outline-none cursor-pointer"
                          >
                            {[...Array(10)].map((_, i) => (
                              <option key={i+1} value={i+1}>Qty: {i+1}</option>
                            ))}
                          </select>
                        </div>

                        <span className="font-semibold text-gray-900 text-base sm:text-lg">${(item.price * item.qty).toFixed(2)}</span>
                      </div>
                      
                      <button onClick={() => removeFromCart(item.id)} className="sm:hidden absolute top-4 right-2 text-gray-400 text-xl font-bold cursor-pointer">×</button>
                    </div>
                  ))}
                </div>
              )}

              {cart.length > 0 && (
                <div className="flex items-center justify-between border-t border-gray-200 pt-4 mt-4 px-1">
                  <button onClick={() => navigate('/products')} className="bg-blue-500 text-white px-4 py-2 rounded font-medium text-sm hover:bg-blue-600 transition-colors flex items-center gap-2 cursor-pointer">
                    <span>←</span> Back to shop
                  </button>
                  <button onClick={clearCart} className="hidden sm:block text-red-500 border border-red-200 rounded px-4 py-2 text-sm font-medium bg-white hover:bg-red-50 cursor-pointer">
                    Remove all
                  </button>
                </div>
              )}

            </div>
          </div>

          <div className="lg:col-span-4 xl:col-span-3 space-y-4 px-4 md:px-0">
            <div className="bg-white border-y md:border border-gray-200 md:rounded-lg p-4 md:p-5 shadow-sm">
              <div className="space-y-3 text-sm border-b border-gray-100 pb-4 text-gray-500">
                <div className="flex justify-between"><span>Subtotal:</span><span className="text-gray-700 font-medium">${subtotal.toFixed(2)}</span></div>
                <div className="flex justify-between text-green-500"><span>Tax (5%):</span><span>+${tax.toFixed(2)}</span></div>
              </div>
              <div className="flex justify-between items-baseline pt-4 mb-4">
                <span className="font-bold text-gray-900 text-base md:text-lg">Total:</span>
                <span className="font-bold text-gray-900 text-xl md:text-2xl">${total.toFixed(2)}</span>
              </div>
              <button disabled={cart.length === 0} className="w-full bg-green-500 hover:bg-green-600 text-white font-medium py-3 rounded-md transition-colors text-center shadow-xs text-base disabled:opacity-50 cursor-pointer">
                Checkout ({cart.length} items)
              </button>
            </div>
          </div>

        </div>

        <div className="bg-white border-y md:border border-gray-200 md:rounded-lg p-4 md:p-6 mt-6 shadow-sm">
          <h2 className="font-bold text-gray-800 mb-4 text-lg md:text-xl tracking-tight px-2 md:px-0">Saved for later</h2>
          
          <div className="flex flex-col md:grid md:grid-cols-4 gap-4 divide-y divide-gray-100 md:divide-y-0">
            {savedItems.map((item) => (
              <div key={item._id} className="pt-4 first:pt-0 md:pt-0 flex flex-row md:flex-col items-center md:items-start gap-4 md:gap-3 group">
                <div className="w-20 h-20 md:w-full md:aspect-square md:bg-gray-50 border border-gray-100 rounded-md flex items-center justify-center p-3 shrink-0 bg-white group-hover:border-gray-200 transition-colors">
                  <img src={item.images[0]} alt={item.name} className="max-w-full max-h-full object-contain mix-blend-multiply" />
                </div>
                <div className="flex-1 md:w-full min-w-0 space-y-1">
                  <span className="hidden md:block font-bold text-gray-900 text-base md:text-lg">${item.price.toFixed(2)}</span>
                  <h3 className="text-sm md:text-base font-medium text-gray-700 md:text-gray-400 leading-snug truncate md:line-clamp-2 md:whitespace-normal">
                    {item.name}
                  </h3>
                  <span className="md:hidden block text-gray-900 font-bold text-base mt-1">${item.price.toFixed(2)}</span>
                  
                  <div className="flex items-center gap-2 mt-3 pt-1 md:pt-0">
                    <button onClick={() => navigate(`/product/${item._id}`)} className="text-blue-500 border border-blue-200 rounded-md px-3 py-1.5 text-xs font-semibold bg-white hover:bg-blue-50 flex items-center gap-1 shadow-xs shrink-0 cursor-pointer">
                       View item
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </main>
    </div>
  );
}