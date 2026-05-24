// models/product.model.js
import mongoose from 'mongoose';

const categories = ['tech', 'furniture', 'clothing', 'cosmetics', 'other'];

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  price: { type: Number, required: true, min: 0 },
  
  // Changed from a single string to an array to support the thumbnail gallery
  images: [{ type: String, required: true }], 
  
  description: { type: String, required: true },
  category: { 
    type: String, 
    required: true, 
    lowercase: true,
    enum: categories,
    default: 'other'
  },
  
  // NEW: UI specific fields
  brand: { type: String, required: true }, // For the sidebar filters (Apple, Samsung, etc.)
  rating: { type: Number, default: 0 },    // For the stars (e.g., 4.5)
  numReviews: { type: Number, default: 0 }, // "32 reviews"
  soldCount: { type: Number, default: 0 },  // "154 orders/sold"
  freeShipping: { type: Boolean, default: false }, // "Free Shipping" green text
  
  // NEW: For the bullet points and table on the details page
  features: [{ type: String }], 
  
  // NEW: For cart selections (Size: M, Color: Blue)
  colors: [{ type: String }],
  sizes: [{ type: String }],

  stock: { type: Number, required: true, min: 0, default: 0 }
}, { timestamps: true });

// Index for search bar text matching
productSchema.index({ name: 'text', brand: 'text', category: 'text' });

const Product = mongoose.model('Product', productSchema);
export default Product;