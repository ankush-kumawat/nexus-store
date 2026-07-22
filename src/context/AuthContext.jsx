import React, { createContext, useState, useEffect } from 'react';
export const AuthContext = createContext();
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const login = async (email, password) => {
    try {
      const namePart = email.split('@')[0];
      const formattedUsername = namePart.charAt(0).toUpperCase() + namePart.slice(1);
      
      const fakeUserData = { 
        username: formattedUsername, 
        email: email, 
        token: 'nexus-secure-jwt-token-2026' 
      };

      localStorage.setItem('user', JSON.stringify(fakeUserData));
      setUser(fakeUserData);
      return true;
    } catch (error) {
      console.error("Login verification failed:", error);
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('cart');
    setUser(null);
    setCart([]);
  };

  const addToCart = (product) => {
    setCart((prevCart) => {
      const isExist = prevCart.find((item) => item.id === product.id);
      let updatedCart;
      
      if (isExist) {
        updatedCart = prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        updatedCart = [...prevCart, { ...product, quantity: 1 }];
      }
      
      localStorage.setItem('cart', JSON.stringify(updatedCart));
      return updatedCart;
    });
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, cart, setCart, addToCart }}>
      {children}
    </AuthContext.Provider>
  );
};