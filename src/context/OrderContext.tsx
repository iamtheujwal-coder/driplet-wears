import React, { createContext, useContext, useState, useEffect } from 'react';

export type OrderStatus = 'PENDING' | 'PROCESSED' | 'SHIPPED' | 'DELIVERED';

export interface OrderItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export interface ShippingDetails {
  fullName: string;
  email: string;
  address: string;
  city: string;
  zip: string;
}

export interface Order {
  id: string;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  date: string;
  shippingDetails: ShippingDetails;
}

interface OrderContextType {
  orders: Order[];
  placeOrder: (items: OrderItem[], total: number, shippingDetails: ShippingDetails) => string;
  getOrderById: (id: string) => Order | undefined;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export const OrderProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [orders, setOrders] = useState<Order[]>([]);

  // Load from LocalStorage
  useEffect(() => {
    const savedOrders = localStorage.getItem('driplet_orders');
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    }
  }, []);

  // Save to LocalStorage
  useEffect(() => {
    localStorage.setItem('driplet_orders', JSON.stringify(orders));
  }, [orders]);

  const placeOrder = (items: OrderItem[], total: number, shippingDetails: ShippingDetails) => {
    const orderId = `DRP-${Math.random().toString(36).substring(2, 7).toUpperCase()}`;
    const newOrder: Order = {
      id: orderId,
      items,
      total,
      status: 'PENDING',
      date: new Date().toISOString(),
      shippingDetails,
    };

    setOrders(prev => [newOrder, ...prev]);
    return orderId;
  };

  const getOrderById = (id: string) => {
    return orders.find(order => order.id === id);
  };

  return (
    <OrderContext.Provider value={{ orders, placeOrder, getOrderById }}>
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
