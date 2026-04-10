import { useState, useEffect } from 'react';
import { useProducts } from '../context/ProductContext';
import type { Product } from '../context/ProductContext';
import { db } from '../lib/firebase';
import { collection, getDocs, doc, updateDoc } from 'firebase/firestore';
import { Loader2, Package, Tag } from 'lucide-react';
import type { Order } from '../context/OrderContext';

const Admin = () => {
    const { products, loading: productsLoading } = useProducts();
    const [orders, setOrders] = useState<Order[]>([]);
    const [ordersLoading, setOrdersLoading] = useState(true);
    const [activeTab, setActiveTab] = useState<'orders' | 'products'>('orders');

    useEffect(() => {
        const fetchAllOrders = async () => {
            try {
                if (!db || !db.type) {
                    setOrders([]);
                    return;
                }
                const querySnapshot = await getDocs(collection(db, "orders"));
                const allOrders: Order[] = [];
                querySnapshot.forEach((doc) => {
                    allOrders.push({ id: doc.id, ...doc.data() } as Order);
                });
                setOrders(allOrders.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
            } catch (error) {
                console.error("Error fetching all orders:", error);
            } finally {
                setOrdersLoading(false);
            }
        };

        fetchAllOrders();
    }, []);

    const handleUpdateOrderStatus = async (orderId: string, newStatus: Order['status']) => {
        try {
            const orderRef = doc(db, "orders", orderId);
            await updateDoc(orderRef, { status: newStatus });
            setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
            alert("Order status updated!");
        } catch (error) {
            console.error("Error updating order:", error);
            alert("Failed to update status.");
        }
    };

    if (productsLoading || ordersLoading) {
        return (
            <div className="min-h-screen pt-32 pb-20 flex justify-center items-center">
                <Loader2 className="animate-spin text-[#ff3f6c] w-12 h-12" />
            </div>
        );
    }

    return (
        <div className="bg-[#f5f5f6] min-h-screen pt-[100px] pb-20">
            <div className="max-w-[1200px] mx-auto px-4">
                
                <div className="flex items-center justify-between mb-8">
                    <h1 className="text-[28px] font-[900] text-[#282c3f] tracking-tighter uppercase">Syndicate Control Panel</h1>
                    <div className="flex gap-4">
                        <button 
                            onClick={() => setActiveTab('orders')}
                            className={`px-6 py-2 font-bold uppercase tracking-wider text-[12px] border-b-4 ${activeTab === 'orders' ? 'border-[#ff3f6c] text-[#ff3f6c]' : 'border-transparent text-[#696b79] hover:text-[#282c3f]'}`}
                        >
                            <Package size={16} className="inline mr-2 -mt-1"/> Orders ({orders.length})
                        </button>
                        <button 
                            onClick={() => setActiveTab('products')}
                            className={`px-6 py-2 font-bold uppercase tracking-wider text-[12px] border-b-4 ${activeTab === 'products' ? 'border-[#ff3f6c] text-[#ff3f6c]' : 'border-transparent text-[#696b79] hover:text-[#282c3f]'}`}
                        >
                            <Tag size={16} className="inline mr-2 -mt-1"/> Products ({products.length})
                        </button>
                    </div>
                </div>

                {activeTab === 'orders' && (
                    <div className="bg-white p-6 shadow-sm rounded-sm">
                        <h2 className="text-[16px] font-bold text-[#282c3f] uppercase mb-6 tracking-wider border-b border-[#eaeaec] pb-4">Recent Orders</h2>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-[14px]">
                                <thead>
                                    <tr className="text-[#696b79] border-b border-[#eaeaec]">
                                        <th className="pb-3 font-normal">Order ID</th>
                                        <th className="pb-3 font-normal">Date</th>
                                        <th className="pb-3 font-normal">Customer</th>
                                        <th className="pb-3 font-normal">Amount</th>
                                        <th className="pb-3 font-normal">Status</th>
                                        <th className="pb-3 font-normal text-right">Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {orders.map(order => (
                                        <tr key={order.id} className="border-b border-[#eaeaec] hover:bg-[#f9f9f9]">
                                            <td className="py-4 font-bold text-[#282c3f]">{(order as any).visualId || order.id.substring(0,6)}</td>
                                            <td className="py-4 text-[#535766]">{new Date(order.date).toLocaleDateString()}</td>
                                            <td className="py-4 text-[#535766]">{order.shippingDetails?.fullName || 'Guest'}</td>
                                            <td className="py-4 font-bold">₹{order.total}</td>
                                            <td className="py-4">
                                                <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                                                    order.status === 'DELIVERED' ? 'bg-[#e0f2f1] text-[#03a685]' :
                                                    order.status === 'SHIPPED' ? 'bg-[#e3f2fd] text-[#1976d2]' :
                                                    'bg-[#fff8e1] text-[#ff905a]'
                                                }`}>
                                                    {order.status}
                                                </span>
                                            </td>
                                            <td className="py-4 text-right flex gap-2 justify-end">
                                                <select 
                                                    value={order.status} 
                                                    onChange={(e) => handleUpdateOrderStatus(order.id, e.target.value as Order['status'])}
                                                    className="border border-[#d4d5d9] text-[12px] p-1 font-bold outline-none"
                                                >
                                                    <option value="PENDING">Pending</option>
                                                    <option value="PROCESSED">Processed</option>
                                                    <option value="SHIPPED">Shipped</option>
                                                    <option value="DELIVERED">Delivered</option>
                                                </select>
                                            </td>
                                        </tr>
                                    ))}
                                    {orders.length === 0 && (
                                        <tr><td colSpan={6} className="text-center py-8 text-[#696b79]">No orders found in database.</td></tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {activeTab === 'products' && (
                    <div className="bg-white p-6 shadow-sm rounded-sm">
                        <div className="flex justify-between items-center mb-6 border-b border-[#eaeaec] pb-4">
                            <h2 className="text-[16px] font-bold text-[#282c3f] uppercase tracking-wider">Product Catalog</h2>
                            <button className="bg-[#282c3f] text-white px-4 py-2 text-[12px] font-bold uppercase tracking-widest hover:bg-[#ff3f6c] transition-colors">
                                + Add Product
                            </button>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                            {products.map((p: Product) => (
                                <div key={p.id} className="border border-[#eaeaec] p-3 text-center">
                                    <div className="aspect-[3/4] bg-[#f5f5f6] mb-3 overflow-hidden">
                                        <img src={p.image} className="w-full h-full object-cover" alt={p.name} />
                                    </div>
                                    <h4 className="text-[12px] font-bold text-[#282c3f] truncate mb-1">{p.name}</h4>
                                    <p className="text-[12px] text-[#03a685] font-bold">₹{p.price}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

            </div>
        </div>
    );
};

export default Admin;
