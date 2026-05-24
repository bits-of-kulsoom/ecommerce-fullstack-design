// server.js
import './config/env.js'; // forces environment loading before anything else hoists
import express from 'express';
import cors from 'cors';
import connectDB from './config/db.js';

import productRoutes from './routes/product.route.js';
import userRoutes from './routes/user.route.js'; // import auth endpoints

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

// mount service components
app.use('/api/products', productRoutes);
app.use('/api/users', userRoutes);

app.get('/', (req, res) => {
  res.send('ecommerce engine online and secured.');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`server operational on port ${PORT}`));