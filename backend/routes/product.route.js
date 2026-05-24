// routes/product.route.js
import express from 'express';
const router = express.Router();
import { upload } from '../config/cloudinary.js';
import { protect, adminOnly } from '../middleware/auth.middleware.js';
import { 
  getAllProducts, 
  getProductById, 
  createProduct, 
  updateProduct, 
  deleteProduct 
} from '../controllers/product.controller.js';

// public read access pathways, strict verification on write operations
router.route('/')
  .get(getAllProducts)
  .post(protect, adminOnly, upload.single('image'), createProduct);

router.route('/:id')
  .get(getProductById)
  .put(protect, adminOnly, upload.single('image'), updateProduct) // <--- Fixed! Added upload middleware
  .delete(protect, adminOnly, deleteProduct);

export default router;