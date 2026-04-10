import React, { createContext, useContext, useState, useEffect } from 'react';
import { db } from '../lib/firebase';
import { collection, getDocs, doc, setDoc } from 'firebase/firestore';
import defaultProducts from '../data/products.json';

export interface Product {
  id: number | string;
  name: string;
  price: number;
  category: string;
  image: string;
  description?: string;
  sizes?: string[];
}

interface ProductContextType {
  products: Product[];
  loading: boolean;
  getProductById: (id: string | number) => Product | undefined;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export const ProductProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // FALLBACK: Serve static JSON data immediately without requiring Firebase credentials
    // This allows the layout to mount and be visible regardless of backend state!
    setProducts(defaultProducts);
    setLoading(false);
  }, []);

  const getProductById = (id: string | number) => {
    return products.find(p => p.id.toString() === id.toString());
  };

  return (
    <ProductContext.Provider value={{ products, loading, getProductById }}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
};
