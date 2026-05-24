// src/pages/ProductListing.jsx
import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';

import SidebarFilter from '../components/SidebarFilter';
import ListingTopBar from '../components/ListingTopBar';
import ProductCard from '../components/ProductCard';
import Pagination from '../components/Pagination';

export default function ProductListing() {
  const [viewMode, setViewMode] = useState('grid'); 
  const [searchParams, setSearchParams] = useSearchParams();
  
  const [products, setProducts] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(true);

  // 1. READ ALL STATES FROM BROWSER URL
  const categoryParam = searchParams.get('category') || '';
  const keywordParam = searchParams.get('keyword') || '';
  const pageParam = parseInt(searchParams.get('page')) || 1;
  const brandParam = searchParams.get('brand') || '';
  const minPriceParam = searchParams.get('minPrice') || '';
  const maxPriceParam = searchParams.get('maxPrice') || '';

  // 2. UPDATE THE FETCH PIPELINE
  useEffect(() => {
    const fetchFilteredProducts = async () => {
      setLoading(true);
      console.log(`📡 Fetching: category="${categoryParam}", keyword="${keywordParam}", page=${pageParam}`);
      
      try {
        const query = new URLSearchParams();
        if (categoryParam) query.append('category', categoryParam);
        if (keywordParam) query.append('keyword', keywordParam);
        if (brandParam) query.append('brand', brandParam);
        if (minPriceParam) query.append('minPrice', minPriceParam);
        if (maxPriceParam) query.append('maxPrice', maxPriceParam);
        
        query.append('page', pageParam);
        query.append('limit', 9); // Using 9 for optimal 3x3 grid display sizing

        const res = await fetch(`http://localhost:5000/api/products?${query.toString()}`);
        const data = await res.json();
        
        if (data.success) {
          console.log(`✅ Success: Found ${data.products.length} items out of ${data.totalCount} total.`);
          setProducts(data.products);
          setTotalCount(data.totalCount);
        } else {
          console.error("❌ Backend error response:", data.error);
        }
      } catch (error) {
        console.error("❌ Network layer connection failure:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchFilteredProducts();
  }, [categoryParam, keywordParam, pageParam, brandParam, minPriceParam, maxPriceParam]);

  // 3. BUILD ACTIVE FILTERS FOR TOP BAR
  const activeFilters = [];
  
  if (categoryParam) activeFilters.push({ type: 'category', value: categoryParam });
  if (keywordParam) activeFilters.push({ type: 'keyword', value: `Search: "${keywordParam}"` });
  
  if (brandParam) {
    brandParam.split(',').forEach(b => {
      activeFilters.push({ type: 'brand', value: b });
    });
  }

  if (minPriceParam || maxPriceParam) {
    let priceLabel = 'Price: ';
    if (minPriceParam && maxPriceParam) priceLabel += `$${minPriceParam} - $${maxPriceParam}`;
    else if (minPriceParam) priceLabel += `Over $${minPriceParam}`;
    else priceLabel += `Under $${maxPriceParam}`;
    activeFilters.push({ type: 'price', value: priceLabel });
  }

  // 4. REMOVE FILTER LOGIC
  const handleRemoveFilter = (filter) => {
    const newParams = new URLSearchParams(searchParams);
    
    if (filter.type === 'category') newParams.delete('category');
    if (filter.type === 'keyword') newParams.delete('keyword');
    
    if (filter.type === 'brand') {
      let currentBrands = newParams.get('brand').split(',');
      currentBrands = currentBrands.filter(b => b !== filter.value);
      if (currentBrands.length > 0) newParams.set('brand', currentBrands.join(','));
      else newParams.delete('brand');
    }
    
    if (filter.type === 'price') {
      newParams.delete('minPrice');
      newParams.delete('maxPrice');
    }

    newParams.set('page', '1');
    setSearchParams(newParams);
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans pb-10">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        
        {/* Breadcrumb Navigation */}
        <nav className="text-sm text-gray-500 mb-4 hidden md:block select-none">
          <Link to="/" className="hover:text-blue-600 transition-colors">Home</Link> 
          <span className="mx-2">{'>'}</span> 
          <span className="text-gray-800 font-medium capitalize">
            {categoryParam ? `${categoryParam} collection` : 'All inventory products'}
          </span>
        </nav>

        <div className="flex flex-col md:flex-row gap-6">
          
          {/* Left Sidebar Layout */}
          <aside className="hidden md:block w-64 shrink-0">
            <SidebarFilter currentCategory={categoryParam} setSearchParams={setSearchParams} searchParams={searchParams} />
          </aside>

          {/* Right Area Grid Content */}
          <div className="flex-1 space-y-4">
            
            {/* Top Bar with dynamic counts and filter removal triggers */}
            <ListingTopBar 
              viewMode={viewMode} 
              setViewMode={setViewMode} 
              totalCount={totalCount}
              activeFilters={activeFilters}
              onRemoveFilter={handleRemoveFilter}
            />

            {loading ? (
               <div className="py-24 flex flex-col justify-center items-center gap-3">
                 <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div>
                 <p className="text-xs text-gray-400 font-medium">Querying Mongo Cluster...</p>
               </div>
            ) : products.length === 0 ? (
               <div className="py-24 border border-dashed border-gray-200 bg-white rounded-lg text-center text-gray-500 text-sm font-medium">
                 No products found matching your current dashboard options.
               </div>
            ) : (
              /* Product Layout Output Container */
              <div className={viewMode === 'grid' ? 'grid grid-cols-2 lg:grid-cols-3 gap-4' : 'flex flex-col gap-4'}>
                {products.map((product) => (
                  <ProductCard 
                    key={product._id} 
                    product={product} 
                    viewMode={viewMode} 
                  />
                ))}
              </div>
            )}

            {!loading && totalCount > 0 && (
              <Pagination current={pageParam} total={totalCount} limit={9} setSearchParams={setSearchParams} searchParams={searchParams} />
            )}
          </div>
        </div>
      </main>
    </div>
  );
}