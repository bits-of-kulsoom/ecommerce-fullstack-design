// src/pages/ProductDetails.jsx
import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import flagDE from '../assets/Layout1/Image/flags/DE.png';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);

  // fetch actual data from db
  useEffect(() => {
    const fetchProductData = async () => {
      try {
        setLoading(true);
        // get the main product
        const res = await fetch(`http://localhost:5000/api/products/${id}`);
        const data = await res.json();
        
        if (data.success) {
          setProduct(data.product);
          
          // fetch related items based on the loaded product's category
          const relatedRes = await fetch(`http://localhost:5000/api/products?category=${data.product.category}&limit=10`);
          const relatedData = await relatedRes.json();
          if (relatedData.success) {
            // filter out the current product from the related list
            setRelated(relatedData.products.filter(p => p._id !== id));
          }
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchProductData();
  }, [id]);

  // push to cart state and redirect
  const handleAddToCart = () => {
    addToCart({
      id: product._id,
      title: product.name,
      price: product.price,
      img: product.images[0],
      seller: product.brand || 'Verified Supplier',
      qty: 1
    });
    navigate('/cart');
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div></div>;
  if (!product) return <div className="min-h-screen flex items-center justify-center text-gray-500">product not found in database.</div>;

  // split related data for the two UI sections
  const youMayLikeData = related.slice(0, 4);
  const relatedProductsData = related.slice(4, 10);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans pb-10">
      <main className="max-w-7xl mx-auto px-0 md:px-4 sm:px-6 lg:px-8 py-4">
        
        <nav className="text-sm text-gray-500 mb-6 hidden md:block capitalize">
          <Link to="/" className="hover:text-blue-600">Home</Link> <span className="mx-1">{'>'}</span> 
          <Link to={`/products?category=${product.category}`} className="hover:text-blue-600">{product.category}</Link> <span className="mx-1">{'>'}</span> 
          <span className="text-gray-800">{product.name}</span>
        </nav>

        <div className="bg-white border-y md:border border-gray-200 md:rounded-lg p-4 md:p-6 mb-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            <div className="lg:col-span-4 flex flex-col gap-4">
              <div className="relative w-full aspect-square bg-gray-100 md:bg-white md:border md:border-gray-200 rounded-lg flex items-center justify-center p-4">
                <img src={product.images[0]} alt={product.name} className="max-w-full max-h-full object-contain mix-blend-multiply" />
              </div>
              <div className="hidden md:flex gap-2 overflow-x-auto">
                {product.images.map((thumb, idx) => (
                  <div key={idx} className={`w-14 h-14 border rounded-md flex items-center justify-center cursor-pointer p-1 ${idx === 0 ? 'border-gray-400' : 'border-gray-200 hover:border-gray-300'}`}>
                    <img src={thumb} alt={`thumb-${idx}`} className="max-w-full max-h-full object-contain mix-blend-multiply" />
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col">
              <div className="hidden md:flex items-center text-green-600 text-sm font-medium mb-1">
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                {product.stock > 0 ? 'In stock' : 'Out of stock'}
              </div>
              <h1 className="text-xl md:text-2xl font-bold text-gray-900 leading-tight mb-3">
                {product.name}
              </h1>
              
              <div className="flex items-center gap-3 text-sm text-gray-500 mb-4">
                <div className="flex items-center text-orange-400">
                  ★★★★<span className="text-gray-300">★</span> <span className="ml-1 text-orange-400 font-medium">{product.rating || '0.0'}</span>
                </div>
                <span className="text-gray-300">•</span>
                <span className="flex items-center gap-1">🛒 {product.soldCount || 0} sold</span>
              </div>

              <div className="bg-red-50 hidden md:flex items-center p-4 rounded-sm mb-4">
                <div>
                  <div className="text-red-500 font-bold text-2xl">${product.price.toFixed(2)}</div>
                </div>
              </div>

              <div className="md:hidden flex flex-col mb-4">
                <div className="flex items-baseline gap-2 mb-3">
                  <span className="text-red-500 font-bold text-2xl">${product.price.toFixed(2)}</span>
                </div>
                <div className="flex gap-2">
                  <button onClick={handleAddToCart} disabled={product.stock === 0} className="flex-1 bg-blue-600 text-white font-medium py-2.5 rounded-md hover:bg-blue-700 disabled:opacity-50 cursor-pointer">Add to cart</button>
                </div>
              </div>

              <div className="grid grid-cols-[120px_1fr] gap-y-3 text-sm pt-2">
                <div className="text-gray-400">Category:</div>
                <div className="text-gray-800 capitalize">{product.category}</div>
                <div className="text-gray-400">Brand:</div>
                <div className="text-gray-800">{product.brand}</div>
                <div className="col-span-2 border-t border-gray-200 my-1 hidden md:block"></div>
                <div className="text-gray-400 hidden md:block">Protection:</div>
                <div className="text-gray-800 hidden md:block">Refund Policy</div>
              </div>
            </div>

            <div className="lg:col-span-3">
              <div className="border border-gray-200 rounded-md p-4 shadow-sm bg-white">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-teal-100 text-teal-500 rounded font-bold text-2xl flex items-center justify-center shrink-0">
                    {product.brand ? product.brand.charAt(0) : 'S'}
                  </div>
                  <div>
                    <div className="text-gray-500 text-xs">Supplier</div>
                    <div className="font-medium text-gray-800 leading-tight">{product.brand || 'Verified Seller'}</div>
                  </div>
                </div>
                <hr className="border-gray-200 mb-4" />
                <div className="hidden md:flex flex-col gap-2">
                  <button onClick={handleAddToCart} disabled={product.stock === 0} className="w-full bg-blue-600 text-white font-medium py-2 rounded text-sm hover:bg-blue-700 transition-colors cursor-pointer disabled:opacity-50">Add to cart</button>
                </div>
              </div>
            </div>

          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="hidden md:block lg:col-span-8 xl:col-span-9 bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
            <div className="flex gap-6 border-b border-gray-200 text-sm font-medium mb-6">
              <span className="text-blue-600 border-b-2 border-blue-600 pb-3 cursor-pointer">Description</span>
            </div>
            <div className="text-gray-600 text-sm leading-relaxed space-y-4 mb-6 whitespace-pre-line">
              {product.description}
            </div>
          </div>

          <div className="hidden lg:block lg:col-span-4 xl:col-span-3 border border-gray-200 rounded-lg p-4 bg-white shadow-sm">
            <h3 className="font-bold text-gray-800 mb-4">You may like</h3>
            <div className="flex flex-col gap-4">
              {youMayLikeData.length > 0 ? youMayLikeData.map((item) => (
                <div key={item._id} onClick={() => navigate(`/product/${item._id}`)} className="flex items-center gap-3 cursor-pointer group">
                  <div className="w-16 h-16 border border-gray-200 rounded-md flex items-center justify-center p-1 shrink-0 bg-white">
                    <img src={item.images[0]} alt={item.name} className="max-w-full max-h-full object-contain mix-blend-multiply" />
                  </div>
                  <div>
                    <h4 className="text-sm text-gray-800 font-medium leading-snug group-hover:text-blue-600 transition-colors line-clamp-2">{item.name}</h4>
                    <p className="text-gray-400 text-xs mt-1">${item.price.toFixed(2)}</p>
                  </div>
                </div>
              )) : <p className="text-sm text-gray-500">no suggestions available.</p>}
            </div>
          </div>
        </div>

        {/* related products dynamically loaded */}
        <div className="bg-white border-y md:border border-gray-200 md:rounded-lg p-4 md:p-6 mt-6 shadow-sm">
          <h3 className="font-bold text-gray-800 mb-4 text-lg">Related products</h3>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-3 md:gap-4">
            {relatedProductsData.map((item) => (
              <div key={item._id} onClick={() => navigate(`/product/${item._id}`)} className="flex flex-col cursor-pointer group">
                <div className="w-full aspect-square bg-gray-50 border border-gray-100 rounded-md flex items-center justify-center p-4 mb-3 group-hover:border-gray-200 transition-colors">
                  <img src={item.images[0]} alt={item.name} className="max-w-full max-h-full object-contain mix-blend-multiply" />
                </div>
                <h4 className="text-sm text-gray-700 leading-snug truncate group-hover:text-blue-600">{item.name}</h4>
                <p className="text-gray-400 text-sm mt-1">${item.price.toFixed(2)}</p>
              </div>
            ))}
          </div>
        </div>

      </main>
    </div>
  );
}