// src/context/CartContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  // 👉 STRATEGY: Initialize state straight out of localStorage so it survives page reloads
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('ecommerce_cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // 👉 STRATEGY: Whenever the cart changes, sync it right back to localStorage
  useEffect(() => {
    localStorage.setItem('ecommerce_cart', JSON.stringify(cart));
  }, [cart]);

  // 1. ADD TO CART FUNCTION
  const addToCart = (product) => {
    setCart((prevCart) => {
      // Check if item already exists in the cart structure
      const existingItem = prevCart.find((item) => item.id === product.id);
      
      if (existingItem) {
        // If it exists, just increment the quantity
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      // If it's a completely new item, push it to the array stack
      return [...prevCart, product];
    });
  };

  // 2. REMOVE FROM CART FUNCTION
  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  // 3. UPDATE QUANTITY FUNCTION
  const updateQuantity = (productId, newQty) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === productId ? { ...item, qty: Number(newQty) } : item
      )
    );
  };

  // 4. GET TOTAL ITEM COUNT (For the Header badge overlay)
  const getCartCount = () => {
    return cart.reduce((total, item) => total + item.qty, 0);
  };

  // 5. CLEAR ENTIRE CART
  const clearCart = () => {
    setCart([]);
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, getCartCount, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};