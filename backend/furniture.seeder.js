// backend/utils/furniture.seeder.js
import mongoose from 'mongoose';
import { v2 as cloudinary } from 'cloudinary';
import dotenv from 'dotenv';
import Product from './models/product.model.js';

dotenv.config({ path: './.env' });

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

const uploadToCloudinary = async (localPath) => {
  try {
    const result = await cloudinary.uploader.upload(localPath, {
      folder: 'ecommerce_products',
    });
    return result.secure_url;
  } catch (error) {
    console.error(`❌ Failed to upload image at ${localPath}:`, error.message);
    throw error;
  }
};

// Based strictly on your frontend asset paths
const furnitureProducts = [
  {
    name: "Soft lounge chair",
    price: 19.00,
    localImages: ["../frontend/src/assets/Image/interior/softchair.png"], 
    description: "Comfortable ergonomic lounge chair perfect for reading or relaxing.",
    category: "furniture",
    brand: "HomeCo",
    rating: 8.5,
    numReviews: 45,
    soldCount: 120,
    freeShipping: false,
    features: ["Plush fabric", "Wooden legs", "Easy assembly"],
    colors: ["Beige", "Gray"],
    sizes: ["Standard"],
    stock: 50
  },
  {
    name: "Kitchen dishes set",
    price: 19.00,
    localImages: ["../frontend/src/assets/Image/interior/dishes.png"],
    description: "Premium ceramic dishware set for your modern kitchen.",
    category: "furniture", // Using furniture to map to 'Home and outdoor'
    brand: "HomeCo",
    rating: 9.2,
    numReviews: 89,
    soldCount: 300,
    freeShipping: true,
    features: ["Microwave safe", "Dishwasher safe", "Ceramic"],
    colors: ["Blue", "White"],
    sizes: ["12-piece"],
    stock: 150
  },
  {
    name: "Ceramic cooking pots",
    price: 19.00,
    localImages: ["../frontend/src/assets/Image/interior/pots.png"],
    description: "Traditional ceramic pots with excellent heat retention.",
    category: "furniture",
    brand: "Generic",
    rating: 8.8,
    numReviews: 34,
    soldCount: 80,
    freeShipping: false,
    features: ["Heat resistant", "Traditional design", "Lid included"],
    colors: ["Brown"],
    sizes: ["Medium", "Large"],
    stock: 40
  },
  {
    name: "Professional Kitchen Mixer",
    price: 100.00,
    localImages: ["../frontend/src/assets/Image/interior/mixer.png"],
    description: "High-power stainless steel stand mixer with multiple attachments.",
    category: "furniture",
    brand: "KitchenPro",
    rating: 9.7,
    numReviews: 210,
    soldCount: 500,
    freeShipping: true,
    features: ["800W Motor", "Stainless steel bowl", "3 attachments"],
    colors: ["Silver"],
    sizes: ["Standard"],
    stock: 25
  },
  {
    name: "High-speed Blenders",
    price: 39.00,
    localImages: ["../frontend/src/assets/Image/interior/blenders.png"],
    description: "Perfect for smoothies, soups, and crushing ice in seconds.",
    category: "furniture",
    brand: "KitchenPro",
    rating: 9.0,
    numReviews: 145,
    soldCount: 320,
    freeShipping: true,
    features: ["Glass pitcher", "Ice crush mode", "Dishwasher safe"],
    colors: ["White"],
    sizes: ["1.5L"],
    stock: 80
  },
  {
    name: "Magazine and folder rack",
    price: 19.00,
    localImages: ["../frontend/src/assets/Image/interior/homeappliance.png"],
    description: "Elegant wireframe rack with leatherette sleeves for home organization.",
    category: "furniture",
    brand: "DecorPlus",
    rating: 8.2,
    numReviews: 12,
    soldCount: 40,
    freeShipping: false,
    features: ["Minimalist design", "Sturdy frame", "Space saving"],
    colors: ["Copper/Brown"],
    sizes: ["Standard"],
    stock: 100
  },
  {
    name: "Textured Ceramic Lamp",
    price: 19.00,
    localImages: ["../frontend/src/assets/Image/interior/lamps.png"],
    description: "Ambient table lamp with a textured stone-finish base and fabric shade.",
    category: "furniture",
    brand: "DecorPlus",
    rating: 9.4,
    numReviews: 76,
    soldCount: 150,
    freeShipping: true,
    features: ["Warm light", "Fabric shade", "Ceramic base"],
    colors: ["Stone Gray"],
    sizes: ["Medium"],
    stock: 60
  },
  {
    name: "Indoor Potted Plant",
    price: 10.00,
    localImages: ["../frontend/src/assets/Image/interior/plants.png"],
    description: "Low-maintenance artificial indoor plant with a modern square pot.",
    category: "furniture",
    brand: "DecorPlus",
    rating: 9.8,
    numReviews: 320,
    soldCount: 890,
    freeShipping: true,
    features: ["Zero maintenance", "Realistic texture", "Modern pot"],
    colors: ["Green/Brown"],
    sizes: ["Small", "Large"],
    stock: 200
  }
];
  
const seedFurniture = async () => {
  try {
    await mongoose.connect("mongodb+srv://kulsoomijaz:kulsoom_123@cluster0.jizutlo.mongodb.net/Ecommerce");
    console.log('🔗 Connected to DB. Initiating Furniture Migration...');

    // Safety: ONLY delete furniture items so we don't kill the Tech products we just uploaded
    await Product.deleteMany({ category: 'furniture' });
    console.log('🗑️  Cleared old furniture data.');

    const finalProducts = [];

    for (const item of furnitureProducts) {
      console.log(`⏳ Uploading: ${item.name}...`);
      
      const cloudImageUrls = [];
      for (const localPath of item.localImages) {
        const secureUrl = await uploadToCloudinary(localPath);
        cloudImageUrls.push(secureUrl);
      }

      finalProducts.push({
        ...item,
        images: cloudImageUrls // Replace local array with live URLs
      });
      
      console.log(`✅ Success: ${item.name}`);
    }

    await Product.insertMany(finalProducts);
    console.log(`🚀 Migration Complete! ${finalProducts.length} furniture items added.`);
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Migration failed:', error);
    process.exit(1);
  }
};

seedFurniture();