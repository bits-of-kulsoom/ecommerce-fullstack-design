// config/cloudinary.js
import { v2 as cloudinary } from 'cloudinary';
import multer from 'multer';
 
// tie your backend node code straight to your cloudinary account
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

// configure multer to store incoming files temporarily as buffer arrays in RAM
const storage = multer.memoryStorage();
export const upload = multer({ storage });

// helper wrapper function to handle streaming data chunks directly to the cloud
export const uploadToCloudinary = (fileBuffer) => {

  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: 'ecommerce_products' }, // this automatically creates an 'ecommerce_products' folder inside your cloudinary media library
      (error, result) => {
        if (result) resolve(result.secure_url); // returns the clean https:// link string
        else reject(error);
      }
    );
    stream.end(fileBuffer);
  });
};