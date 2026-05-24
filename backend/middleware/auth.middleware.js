// middleware/auth.middleware.js
import jwt from 'jsonwebtoken';
import User from '../models/user.model.js';

// interceptor to verify token and validate standard session
export const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      // split token string out from 'Bearer <token>' pattern
      token = req.headers.authorization.split(' ')[1];
      
      // decrypt token signature string
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // mount decoded database profile metadata directly onto request object minus password hashes
      req.user = await User.findById(decoded.id).select('-password');
      
      return next();
    } catch (error) {
        console.log(error)
      return res.status(401).json({ success: false, message: 'not authorized, token validation failed' });
    }
  }

  if (!token) {
    return res.status(401).json({ success: false, message: 'not authorized, access session token missing' });
  }
};

// block access if user role is not explicitly admin
export const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403).json({ success: false, message: 'access forbidden: resource restricted to admins only' });
  }
};