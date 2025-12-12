
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import axios from 'axios';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItemCount, setCartItemCount] = useState(0);

  const fetchCartCount = useCallback(async () => {
    const customerId = localStorage.getItem("customer_id");
    if (customerId) {
      try {
        const res = await axios.get(`http://localhost:5000/api/cart/${customerId}`);
        const total = res.data.reduce((acc, item) => acc + item.quantity, 0);
        setCartItemCount(total);
      } catch (err) {
        // Error handled silently - cart count will remain 0
        if (process.env.NODE_ENV === 'development') {
          // eslint-disable-next-line no-console
          console.error("Failed to fetch cart", err);
        }
      }
    }
  }, []);

  useEffect(() => {
    fetchCartCount();
  }, [fetchCartCount]);

  return (
    <CartContext.Provider value={{ cartItemCount, setCartItemCount, fetchCartCount }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
