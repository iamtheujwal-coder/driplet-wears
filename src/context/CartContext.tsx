import React, { createContext, useContext, useState, useEffect } from 'react';

interface Product {
  id: number | string;
  name: string;
  price: number;
  category: string;
  image: string;
  description?: string;
}

interface CartItem extends Product {
  quantity: number;
  size?: string;
}

interface AddToCartParams {
  product: Product;
  quantity?: number;
  size?: string;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (params: AddToCartParams | Product) => void;
  removeFromCart: (id: number | string, size?: string) => void;
  updateQuantity: (id: number | string, delta: number, size?: string) => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
  notification: { message: string; show: boolean } | null;
  showNotification: (message: string) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    const savedCart = localStorage.getItem('driplet_cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [notification, setNotification] = useState<{ message: string; show: boolean } | null>(null);

  const showNotification = (message: string) => {
    setNotification({ message, show: true });
    // Reset notification after 3 seconds
    const timer = setTimeout(() => setNotification(null), 3000);
    return () => clearTimeout(timer);
  };

  useEffect(() => {
    localStorage.setItem('driplet_cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (input: AddToCartParams | Product) => {
    let product: Product;
    let quantity = 1;
    let size: string | undefined;

    if ('product' in input) {
      product = input.product;
      quantity = input.quantity || 1;
      size = input.size;
    } else {
      product = input;
    }

    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id && item.size === size);
      if (existingItem) {
        return prevCart.map((item) =>
          (item.id === product.id && item.size === size) 
            ? { ...item, quantity: item.quantity + quantity } 
            : item
        );
      }
      return [...prevCart, { ...product, quantity, size }];
    });
    showNotification(`Added ${product.name} to your bag`);
  };

  const removeFromCart = (id: number | string, size?: string) => {
    setCart((prevCart) => prevCart.filter((item) => !(item.id === id && item.size === size)));
  };

  const updateQuantity = (id: number | string, delta: number, size?: string) => {
    setCart((prevCart) =>
      prevCart.map((item) => {
        if (item.id === id && item.size === size) {
          const newQuantity = Math.max(1, item.quantity + delta);
          return { ...item, quantity: newQuantity };
        }
        return item;
      })
    );
  };

  const clearCart = () => setCart([]);

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <CartContext.Provider value={{ 
      cart, 
      addToCart, 
      removeFromCart, 
      updateQuantity, 
      clearCart, 
      totalItems, 
      subtotal,
      notification,
      showNotification
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
