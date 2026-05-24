// controllers/product.controller.js
import Product from '../models/product.model.js';
import { uploadToCloudinary } from '../config/cloudinary.js';
 
// controllers/product.controller.js
export const getAllProducts = async (req, res) => {
  try {
    const { keyword, category, brand, minPrice, maxPrice, page = 1, limit = 20 } = req.query;
    let queryOptions = {};

    // 1. ROBUST KEYWORD MATCHING
    if (keyword && keyword.trim() !== '') {
      const sanitizedKeyword = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').trim();
      const words = sanitizedKeyword.split(/\s+/);
      const regexConditions = words.map(word => ({
        $or: [
          { name: { $regex: word, $options: 'i' } },
          { brand: { $regex: word, $options: 'i' } },
          { description: { $regex: word, $options: 'i' } }
        ]
      }));
      queryOptions.$and = regexConditions;
    }

    // 2. CATEGORY MATCHING
    if (category && category !== 'all') {
      queryOptions.category = category.toLowerCase();
    }

    // 3. BRAND MATCHING (Supports multiple comma-separated brands)
    if (brand) {
      const brandArray = brand.split(',').map(b => b.trim());
      // Case-insensitive exact match for each selected brand
      queryOptions.brand = { $in: brandArray.map(b => new RegExp(`^${b}$`, 'i')) };
    }

    // 4. PRICE RANGE MATCHING
    if (minPrice || maxPrice) {
      queryOptions.price = {};
      if (minPrice) queryOptions.price.$gte = Number(minPrice);
      if (maxPrice) queryOptions.price.$lte = Number(maxPrice);
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [totalCount, products] = await Promise.all([
      Product.countDocuments(queryOptions),
      Product.find(queryOptions).sort({ createdAt: -1 }).skip(skip).limit(parseInt(limit))
    ]);

    res.status(200).json({ success: true, totalCount, products });
  } catch (error) {
    console.error('❌ Search error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
};
// @desc    get single product details
// @route   GET /api/products/:id
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: 'product not found' });
    }
    res.status(200).json({ success: true, product });
  } catch (error) {
    console.error('Error fetching product:', error);
    res.status(500).json({ success: false, error: error.message });
  }
};

// @desc    create a new product with image upload capabilities
// @route   POST /api/products
export const createProduct = async (req, res) => {
  try {
    let imageUrl = '';

    // check if multer intercepted a raw file stream
    if (req.file) {
      // ship the raw file buffer directly to cloudinary
      imageUrl = await uploadToCloudinary(req.file.buffer);
    } else if (req.body.image) {
      // fallback if you pass a direct link string
      imageUrl = req.body.image;
    } else {
      return res.status(400).json({ success: false, message: 'please upload an image or provide a link' });
    }

    // construct data layout aligning with the schema array
    const productData = {
      name: req.body.name,
      price: req.body.price,
      description: req.body.description,
      category: req.body.category,
      brand: req.body.brand, // added missing brand field
      stock: req.body.stock,
      images: [imageUrl] // changed to array to match schema
    };

    const product = await Product.create(productData);
    res.status(201).json({ success: true, product });
  } catch (error) {
    console.log(error)
    res.status(400).json({ success: false, error: error.message });
  }
};

// @desc    update a product
// @route   PUT /api/products/:id
export const updateProduct = async (req, res) => {
  try {
    let product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ success: false, message: 'product not found' });

    // grab the incoming text data
    const updateData = { ...req.body };

    // if a new file is uploaded push it to cloudinary and update the array
    if (req.file) {
      const imageUrl = await uploadToCloudinary(req.file.buffer);
      updateData.images = [imageUrl];
    }

    product = await Product.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true
    });
    
    res.status(200).json({ success: true, product });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// @desc    delete a product
// @route   DELETE /api/products/:id
export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ success: false, message: 'product not found' });

    await product.deleteOne();
    res.status(200).json({ success: true, message: 'product removed successfully' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};