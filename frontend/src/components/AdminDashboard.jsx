// src/components/AdminDashboard.jsx
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function AdminDashboard() {
  const { token } = useAuth();
  
  // State for data
  const [products, setProducts] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  
  // State for queries and pagination
  const [keyword, setKeyword] = useState('');
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(true);

  // Debounce search effect (Resets to page 1 when user types)
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      setPage(1);
      fetchProducts(1, keyword, true); // true = overwrite products array
    }, 400); // Wait 400ms after user stops typing before fetching

    return () => clearTimeout(delayDebounceFn);
  }, [keyword]);

  // Infinite Scroll effect (Fires when page state increments)
  useEffect(() => {
    if (page > 1) {
      fetchProducts(page, keyword, false); // false = append to products array
    }
  }, [page]);

  const fetchProducts = async (currentPage, currentKeyword, isNewSearch) => {
    try {
      if (isNewSearch) setLoading(true);
      
      const res = await fetch(`http://localhost:5000/api/products?page=${currentPage}&limit=20&keyword=${currentKeyword}`);
      const data = await res.json();
      
      if (data.success) {
        setTotalCount(data.totalCount);
        
        if (isNewSearch) {
          setProducts(data.products);
        } else {
          // Append new items to the bottom of the list
          setProducts(prev => [...prev, ...data.products]);
        }
        
        // If we received fewer than 20 items, we've hit the end of the database
        setHasMore(data.products.length === 20);
      }
    } catch (error) {
      console.error("Failed to fetch inventory:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (productId) => {
    if (!window.confirm("Are you sure you want to permanently delete this product?")) return;

    try {
      const res = await fetch(`http://localhost:5000/api/products/${productId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      
      const data = await res.json();
      if (data.success) {
        setProducts(products.filter(p => p._id !== productId));
        setTotalCount(prev => prev - 1); // Adjust true count dynamically
      } else {
        alert(data.message || 'Failed to delete product');
      }
    } catch (error) {
      console.error("Delete error:", error);
      alert('An error occurred while deleting.');
    }
  };

  // INTERSECTION OBSERVER FOR INFINITE SCROLL
  const observer = useRef();
  const lastProductElementRef = useCallback(node => {
    if (loading) return;
    if (observer.current) observer.current.disconnect();
    
    observer.current = new IntersectionObserver(entries => {
      // If the last row enters the viewport and there are more items in DB
      if (entries[0].isIntersecting && hasMore) {
        setPage(prevPage => prevPage + 1);
      }
    });
    
    if (node) observer.current.observe(node);
  }, [loading, hasMore]);

  return (
    <div className="bg-white border border-gray-200 rounded-md shadow-sm overflow-hidden">
      
      {/* Table Header Section with Search */}
     <div className="px-4 md:px-6 py-5 border-b border-gray-200 flex flex-col md:flex-row justify-between items-start md:items-center bg-white gap-4">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Manage Inventory</h1>
          <p className="text-sm text-gray-500 mt-1">View, edit, and remove products.</p>
        </div>
        
        {/* Wrapped search and count to be 100% width on mobile */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto">
          {/* Search Input */}
          <div className="relative w-full md:w-64">
            <input 
              type="text" 
              placeholder="Search by product name..." 
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
            />
            <svg className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
            </svg>
          </div>
          
          {/* Precise Total Count Badge */}
          <div className="text-sm font-semibold text-blue-600 bg-blue-50 px-3 py-2 rounded-md shrink-0">
            {totalCount.toLocaleString()} Total Items
          </div>
        </div>
      </div>

      {/* Data Table */}
     <div className="overflow-x-auto w-full">
        <table className="w-full min-w-[800px] text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200 text-xs text-gray-500 uppercase tracking-wider">
              <th className="px-6 py-3 font-semibold">Product</th>
              <th className="px-6 py-3 font-semibold">Category</th>
              <th className="px-6 py-3 font-semibold">Price</th>
              <th className="px-6 py-3 font-semibold">Stock</th>
              <th className="px-6 py-3 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {products.length === 0 && !loading ? (
              <tr>
                <td colSpan="5" className="px-6 py-8 text-center text-gray-500 text-sm">
                  {keyword ? 'No products found matching your search.' : 'No products found in the database.'}
                </td>
              </tr>
            ) : (
              products.map((product, index) => {
                // Attach the observer ref to the VERY LAST row in the currently loaded array
                const isLastElement = products.length === index + 1;
                
                return (
                  <tr 
                    key={product._id} 
                    ref={isLastElement ? lastProductElementRef : null}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    {/* Image & Name */}
                    <td className="px-6 py-4 flex items-center gap-4">
                      <div className="w-10 h-10 rounded border border-gray-200 bg-white flex items-center justify-center p-1 shrink-0">
                        <img 
                          src={product.images[0]} 
                          alt={product.name} 
                          className="max-w-full max-h-full object-contain mix-blend-multiply"
                        />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-900 line-clamp-1" title={product.name}>
                          {product.name}
                        </p>
                        <p className="text-xs text-gray-500">{product.brand}</p>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="px-6 py-4">
                      <span className="inline-flex px-2 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded capitalize">
                        {product.category}
                      </span>
                    </td>

                    {/* Price */}
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">
                      ${product.price.toFixed(2)}
                    </td>

                    {/* Stock */}
                    <td className="px-6 py-4 text-sm">
                      {product.stock > 10 ? (
                        <span className="text-green-600 font-medium">{product.stock} in stock</span>
                      ) : product.stock > 0 ? (
                        <span className="text-orange-500 font-medium">Low: {product.stock} left</span>
                      ) : (
                        <span className="text-red-500 font-bold">Out of stock</span>
                      )}
                    </td>

                    {/* Actions */}
                    <td className="px-6 py-4 text-right space-x-3">
                      <Link 
                        to={`/admin/edit-product/${product._id}`}
                        className="text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors"
                      >
                        Edit
                      </Link>
                      <button 
                        onClick={() => handleDelete(product._id)}
                        className="text-sm font-medium text-red-600 hover:text-red-800 transition-colors cursor-pointer"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
        
        {/* Loading Indicator for Infinite Scroll */}
        {loading && (
          <div className="py-6 flex justify-center items-center">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
          </div>
        )}
      </div>
    </div>
  );
}