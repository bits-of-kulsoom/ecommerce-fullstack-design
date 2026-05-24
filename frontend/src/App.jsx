// src/App.jsx
import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom';
import Header from './components/Header'; 
import Footer from './components/Footer'; 
import Login from './pages/Login';
import AdminPanel from './pages/AdminPanel';

import Home from './pages/Home';
import ProductListing from './pages/ProductListing';
import ProductDetail from './pages/ProductDetails';
import ShoppingCart from './pages/ShoppingCart';
import Profile from './pages/Profile';
import Register from './pages/Register';


//  Import the protective gateway component we just coded
import ProtectedRoute from './components/ProtectedRoute';

const MainLayout = () => {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header />
      <main className="flex-grow">
        <Outlet /> 
      </main>
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <Router>
      <Routes>
        {/* ROUTES WITH HEADER & FOOTER */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<ProductListing />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<ShoppingCart />} />
          <Route path="/profile" element={<Profile />} />
        </Route>

        {/* STANDALONE ROUTES (NO HEADER/FOOTER) */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        {/* CHANGED: Wrapped the Admin Panel path inside the ProtectedRoute guard layer */}
        <Route element={<ProtectedRoute />}>
          <Route path="/admin/*" element={<AdminPanel />} />
        </Route>
        
      </Routes>
    </Router>
  );
}