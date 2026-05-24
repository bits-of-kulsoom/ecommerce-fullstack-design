// backend/utils/cloudinary.seeder.js
import mongoose from 'mongoose';
import { v2 as cloudinary } from 'cloudinary';
import dotenv from 'dotenv';
import Product from '../models/product.model.js';

// Load environment variables
dotenv.config({ path: './.env' });

// Initialize Cloudinary with your keys
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

// Helper function to upload a local file to Cloudinary
const uploadToCloudinary = async (localPath) => {
  try {
    const result = await cloudinary.uploader.upload(localPath, {
      folder: 'ecommerce_products',
    });
    return result.secure_url;
  } catch (error) {
    console.error(` Failed to upload image at ${localPath}:`, error.message);
    throw error;
  }
};

// Your raw data with LOCAL file paths
const rawProducts = [
  {
    name: "T-shirts with multiple colors, for men",
    price: 10.30,
    // UPDATE THIS PATH to point to your actual local file relative to the backend folder
    localImages: ["../frontend/src/assets/Layout/alibaba/Image/cloth/shirt.png"], 
    description: "Comfortable and breathable cotton t-shirt perfect for everyday wear.",
    category: "clothing",
    brand: "Generic",
    rating: 8.5,
    numReviews: 120,
    soldCount: 450,
    freeShipping: true,
    features: ["100% Cotton", "Multiple Colors", "Standard Fit"],
    colors: ["Blue", "Red", "Black"],
    sizes: ["S", "M", "L"],
    stock: 200
  },
  {
    name: "Headset for gaming with mic",
    price: 8.99,
    localImages: ["../frontend/src/assets/Image/tech/headphones.png"],
    description: "Immersive gaming headset with noise-canceling microphone.",
    category: "tech",
    brand: "GamerPro",
    rating: 9.1,
    numReviews: 340,
    soldCount: 890,
    freeShipping: false,
    features: ["Noise Canceling", "Surround Sound", "USB Connection"],
    colors: ["White/Gray"],
    sizes: ["Standard"],
    stock: 50
  },
  {
    name: "Canon camera black, 100x zoom",
    price: 99.00,
    localImages: ["../frontend/src/assets/Image/tech/canoncamera.png"],
    description: "High-resolution digital camera with powerful optical zoom.",
    category: "tech",
    brand: "Canon",
    rating: 9.5,
    numReviews: 56,
    soldCount: 112,
    freeShipping: true,
    features: ["100x Optical Zoom", "4K Video", "Image Stabilization"],
    colors: ["Black"],
    sizes: ["Standard"],
    stock: 15
  }
  // Add the rest of your products here...
];

const runMigration = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log(' Connected to Database. Starting Cloudinary Migration...');

    // 1. Wipe the old database clean
    await Product.deleteMany();
    console.log('  Purged old database entries.');

    const finalProducts = [];

    // 2. Loop through each product, upload its images, and build the final object
    for (const item of rawProducts) {
      console.log(` Uploading images for: ${item.name}...`);
      
      const cloudImageUrls = [];
      for (const localPath of item.localImages) {
        const secureUrl = await uploadToCloudinary(localPath);
        cloudImageUrls.push(secureUrl);
      }

      // 3. Construct the final object matching your MongoDB schema
      finalProducts.push({
        name: item.name,
        price: item.price,
        images: cloudImageUrls, // REPLACED local paths with Cloudinary URLs
        description: item.description,
        category: item.category,
        brand: item.brand,
        rating: item.rating,
        numReviews: item.numReviews,
        soldCount: item.soldCount,
        freeShipping: item.freeShipping,
        features: item.features,
        colors: item.colors,
        sizes: item.sizes,
        stock: item.stock
      });
      
      console.log(` Successfully processed: ${item.name}`);
    }

    // 4. Save everything to MongoDB
    await Product.insertMany(finalProducts);
    console.log(` Migration Complete! ${finalProducts.length} products saved to DB with live Cloudinary URLs.`);
    
    process.exit(0);
  } catch (error) {
    console.error(' Migration failed:', error);
    process.exit(1);
  }
};

runMigration();