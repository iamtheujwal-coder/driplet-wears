import React, { createContext, useContext, useState, useEffect } from 'react';
import { db } from '../lib/firebase';
import { collection, addDoc, getDocs, doc, getDoc, query, where } from 'firebase/firestore';
import { useAuth } from './AuthContext';

export type OrderStatus = 'PENDING' | 'PROCESSED' | 'SHIPPED' | 'DELIVERED';

export interface OrderItem {
  id: number | string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  size?: string;
}

export interface ShippingDetails {
  fullName: string;
  email: string;
  address: string;
  city: string;
  state: string;
  pinCode: string;
}

export interface Order {
  id: string;
  userId?: string;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  date: string;
  shippingDetails: ShippingDetails;
}

interface OrderContextType {
  orders: Order[];
  loading: boolean;
  placeOrder: (items: OrderItem[], total: number, shippingDetails: ShippingDetails) => Promise<string>;
  getOrderById: (id: string) => Promise<Order | undefined>;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export const OrderProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  // Fetch orders from Firestore when user changes
  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true);
      if (user) {
        try {
          if (!db || !db.type) {
             console.warn("DB mock detected, skipping order fetch");
             setOrders([]);
             setLoading(false);
             return;
          }
          const q = query(collection(db, "orders"), where("userId", "==", user.uid));
          const querySnapshot = await getDocs(q);
          const userOrders: Order[] = [];
          querySnapshot.forEach((doc) => {
            userOrders.push({ id: doc.id, ...doc.data() } as Order);
          });
          setOrders(userOrders.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
        } catch (error) {
          console.error("Error fetching orders:", error);
        }
      } else {
        setOrders([]);
      }
      setLoading(false);
    };

    fetchOrders();
  }, [user]);

  const placeOrder = async (items: OrderItem[], total: number, shippingDetails: ShippingDetails) => {
    // Generate a human-readable tracking ID
    const visualId = `DRP-${Math.random().toString(36).substring(2, 7).toUpperCase()}`;
    
    const newOrder = {
      visualId, // for displaying to user
      userId: user ? user.uid : 'guest',
      items,
      total,
      status: 'PENDING' as OrderStatus,
      date: new Date().toISOString(),
      shippingDetails,
    };

    try {
      const docRef = await addDoc(collection(db, "orders"), newOrder);
      const savedOrder = { id: docRef.id, ...newOrder };
      setOrders(prev => [savedOrder, ...prev]);
      return newOrder.visualId;
    } catch (error) {
      console.error("Error placing order:", error);
      throw error;
    }
  };

  const getOrderById = async (id: string) => {
    // First check local state
    const localOrder = orders.find(order => order.id === id || (order as any).visualId === id);
    if (localOrder) return localOrder;

    // Try fetching from firestore by visualId
    try {
      const q = query(collection(db, "orders"), where("visualId", "==", id));
      const querySnapshot = await getDocs(q);
      if (!querySnapshot.empty) {
        const docSnap = querySnapshot.docs[0];
        return { id: docSnap.id, ...docSnap.data() } as Order;
      }
      
      // Fallback: search by document id
      const docRef = doc(db, "orders", id);
      const docSnapFallback = await getDoc(docRef);
      if (docSnapFallback.exists()) {
        return { id: docSnapFallback.id, ...docSnapFallback.data() } as Order;
      }
    } catch (error) {
      console.error("Error fetching single order:", error);
    }
    return undefined;
  };

  return (
    <OrderContext.Provider value={{ orders, loading, placeOrder, getOrderById }}>
      {children}
    </OrderContext.Provider>
  );
};

export const useOrders = () => {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrders must be used within an OrderProvider');
  }
  return context;
};
