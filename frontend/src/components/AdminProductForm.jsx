// src/components/AdminProductForm.jsx
import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function AdminProductForm() {
  const { id } = useParams(); // If ID exists, we are in EDIT mode
  const navigate = useNavigate();
  const { token } = useAuth();
  
  const isEditMode = Boolean(id);
  const [loading, setLoading] = useState(isEditMode);
  const [existingImage, setExistingImage] = useState(null);

  const { 
    register, 
    handleSubmit, 
    reset,
    formState: { errors, isSubmitting } 
  } = useForm({
    defaultValues: {
      name: '', price: '', description: '', category: 'tech', brand: '', stock: ''
    }
  });

  // If in Edit Mode, fetch the product and pre-fill the form
  useEffect(() => {
    if (isEditMode) {
      const fetchProduct = async () => {
        try {
          const res = await fetch(`http://localhost:5000/api/products/${id}`);
          const data = await res.json();
          if (data.success) {
            // Pre-fill the form inputs
            reset({
              name: data.product.name,
              price: data.product.price,
              description: data.product.description,
              category: data.product.category,
              brand: data.product.brand,
              stock: data.product.stock,
            });
            // Keep a reference to the existing image to display it
            setExistingImage(data.product.images[0]);
          }
        } catch (error) {
          console.error("Failed to fetch product for editing", error);
        } finally {
          setLoading(false);
        }
      };
      fetchProduct();
    }
  }, [id, reset, isEditMode]);

const onSubmitProduct = async (data) => {
    try {
      const formData = new FormData();
      formData.append('name', data.name);
      formData.append('price', data.price);
      formData.append('description', data.description);
      formData.append('category', data.category);
      formData.append('brand', data.brand);
      formData.append('stock', data.stock);
      
      // if the user uploaded a new image append it
      if (data.image && data.image[0]) {
        formData.append('image', data.image[0]);
      }

      const url = isEditMode 
        ? `http://localhost:5000/api/products/${id}` 
        : 'http://localhost:5000/api/products';
        
      const method = isEditMode ? 'PUT' : 'POST';

      // actual fetch request no mock stuff
      const res = await fetch(url, { 
        method, 
        body: formData, 
        headers: { Authorization: `Bearer ${token}` } 
      });
      
      const result = await res.json();
      
      if (result.success) {
         navigate('/admin');
      } else {
         alert(result.message || 'failed to save product');
      }

    } catch (err) {
      console.error(err);
      alert('failed to save product.');
    }
  };

  if (loading) return <div className="p-8 text-gray-500">Loading product data...</div>;

  return (
    <div className="max-w-3xl mx-auto bg-white border border-gray-200 rounded-md shadow-sm p-8">
      <div className="border-b border-gray-200 pb-4 mb-6 flex justify-between items-center">
        <div>
          <h1 className="text-xl font-bold text-gray-900">
            {isEditMode ? 'Edit Product Details' : 'Create New Inventory Product'}
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            {isEditMode ? 'Update the parameters below to modify the live listing.' : 'Fill out parameters to push a new product to your storefront.'}
          </p>
        </div>
        <button onClick={() => navigate('/admin')} className="text-sm text-gray-500 hover:text-gray-800">
          Cancel & Return
        </button>
      </div>

      <form onSubmit={handleSubmit(onSubmitProduct)} className="space-y-6">
        
        {/* Row 1: Name and Brand */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">Product Name</label>
            <input type="text" className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none" 
              {...register('name', { required: 'Name is required' })} />
            {errors.name && <p className="text-xs text-red-500 font-medium mt-1">{errors.name.message}</p>}
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">Brand Name</label>
            <input type="text" className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none" 
              {...register('brand', { required: 'Brand is required' })} />
            {errors.brand && <p className="text-xs text-red-500 font-medium mt-1">{errors.brand.message}</p>}
          </div>
        </div>

        {/* Row 2: Category, Price, Stock */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">Category</label>
            <select className="w-full px-3 py-2 text-sm bg-white border border-gray-300 rounded focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none" 
              {...register('category')}>
              <option value="tech">Tech</option>
              <option value="furniture">Furniture</option>
              <option value="clothing">Clothing</option>
              <option value="cosmetics">Cosmetics</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">Price (USD)</label>
            <input type="number" step="0.01" className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none" 
              {...register('price', { required: 'Price is required' })} />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">Stock Count</label>
            <input type="number" className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none" 
              {...register('stock', { required: 'Stock is required' })} />
          </div>
        </div>

        {/* Row 3: Description */}
        <div>
          <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">Product Description</label>
          <textarea rows="4" className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none" 
            {...register('description', { required: 'Description is required' })}></textarea>
        </div>

        {/* Row 4: File Input */}
        <div>
          <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
            {isEditMode ? 'Replace Display Image (Optional)' : 'Upload Display Image'}
          </label>
          
          {isEditMode && existingImage && (
            <div className="mb-3">
              <p className="text-xs text-gray-500 mb-1">Current Image:</p>
              <img src={existingImage} alt="Current" className="h-20 w-20 object-contain border border-gray-200 rounded p-1" />
            </div>
          )}

          <input type="file" accept="image/*" 
            className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
            {...register('image', { required: !isEditMode ? 'Image is required for new products' : false })} 
          />
          {errors.image && <p className="text-xs text-red-500 font-medium mt-1">{errors.image.message}</p>}
        </div>

        {/* Form Actions */}
        <div className="flex justify-end pt-4 border-t border-gray-200 gap-3">
          <button type="button" onClick={() => navigate('/admin')} className="px-6 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded hover:bg-gray-50">
            Cancel
          </button>
          <button type="submit" disabled={isSubmitting} className="bg-blue-600 text-white font-medium text-sm px-6 py-2 rounded hover:bg-blue-700 disabled:opacity-50 shadow-sm">
            {isSubmitting ? 'Saving...' : isEditMode ? 'Update Product' : 'Publish Product'}
          </button>
        </div>
      </form>
    </div>
  );
}