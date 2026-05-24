// src/context/CartContext.jsx
import { createContext, useState, useEffect, useContext } from 'react';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  // Read baseline initial state array out of local cache memory array
  const [cartItems, setCartItems] = useState(() => {
    const cachedItems = localStorage.getItem('cart');
    return cachedItems ? JSON.parse(cachedItems) : [];
  });

  // Always keep localStorage updated whenever the cart state changes
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);

  // Add Item or increment quantity if match criteria is identical
  const addToCart = (product, selectedColor = 'Default', selectedSize = 'Standard') => {
    setCartItems((prevItems) => {
      // Check if item with exact same parameters already exists inside the cart array
      const existingIndex = prevItems.findIndex(
        (item) => item._id === product._id && item.color === selectedColor && item.size === selectedSize
      );

      if (existingIndex > -1) {
        // If it exists, copy array and increment target element quantity counter
        const updatedItems = [...prevItems];
        updatedItems[existingIndex].qty += 1;
        return updatedItems;
      }

      // If it's a completely new unique combination entry, append it
      return [...prevItems, { ...product, qty: 1, color: selectedColor, size: selectedSize }];
    });
  };

  // Change quantity value based on direct user input adjustments (like the selectors in your UI)
  const updateQuantity = (productId, color, size, targetQuantity) => {
    if (targetQuantity < 1) return;
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item._id === productId && item.color === color && item.size === size
          ? { ...item, qty: Number(targetQuantity) }
          : item
      )
    );
  };

  // Remove individual target specific item row entirely
  const removeFromCart = (productId, color, size) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => !(item._id === productId && item.color === color && item.size === size))
    );
  };

  // Clear everything out completely
  const clearCart = () => setCartItems([]);

  // DYNAMIC CALCULATORS (Directly matches the financial numbers side-bar in your UI mockup)
  const getSubtotal = () => cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
  const getCartCount = () => cartItems.reduce((acc, item) => acc + item.qty, 0);
  
  const getTaxEstimation = () => getSubtotal() * 0.05; // 5% mock calculation metric
  const getShippingCost = () => (getSubtotal() > 100 || getCartCount() === 0 ? 0 : 10.00); // Free delivery condition match
  const getTotalCost = () => getSubtotal() + getTaxEstimation() + getShippingCost();

  return (
    <CartContext.Provider value={{
      cartItems, addToCart, updateQuantity, removeFromCart, clearCart,
      getCartCount, getSubtotal, getTaxEstimation, getShippingCost, getTotalCost
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);