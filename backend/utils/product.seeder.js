

// this file is useless now


// utils/product.seeder.js
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from '../models/product.model.js';

// point to our environment variables file
dotenv.config({ path: './.env' });

const sampleProducts = [
  {
    name: "Apex Mechanical Keyboard",
    price: 129.99,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?q=80&w=500",
    description: "60% layout mechanical keyboard with hot-swappable tactile linear switches and crisp white backlighting.",
    category: "tech",
    stock: 15
  },
  {
    name: "Ergonomic Mesh Office Chair",
    price: 249.50,
    image: "https://images.unsplash.com/photo-1505797149-43b0069ec26b?q=80&w=500",
    description: "High-back mesh desk chair featuring adjustable 3D armrests and dynamic lumbar support.",
    category: "furniture",
    stock: 7
  },
  {
    name: "Oversized Heavyweight Hoodie",
    price: 55.00,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=500",
    description: "Premium 450GSM cotton hoodie with a relaxed dropped-shoulder silhouette.",
    category: "clothing",
    stock: 40
  },
  {
    name: "Hydrating Facial Serum",
    price: 32.00,
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=500",
    description: "Advanced hyaluronic acid complex designed to lock in moisture and restore skin radiance.",
    category: "cosmetics",
    stock: 22
  },
  {
    name: "Minimalist Aluminum Water Bottle",
    price: 19.99,
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?q=80&w=500",
    description: "Double-walled vacuum insulated bottle keeping liquids icy cold for up to 24 hours.",
    category: "other",
    stock: 50
  }
];

const seedProducts = async () => {
  try {
    // connect using our URI constant from the env file
    await mongoose.connect("mongodb+srv://kulsoomijaz:kulsoom_123@cluster0.jizutlo.mongodb.net/Ecommerce");
    console.log('mongodb connection established for seeding');

    // clear out anything already there so we don't duplicate items
    await Product.deleteMany();
    console.log('existing products purged from collection');

    // drop our fresh array in
    await Product.insertMany(sampleProducts);
    console.log('sample products successfully loaded into database');

    // exit cleanly
    process.exit(0);
  } catch (error) {
    console.error(`error seeding database: ${error.message}`);
    process.exit(1);
  }
};

// run the function
seedProducts();