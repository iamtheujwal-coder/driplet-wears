import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useOrders } from '../context/OrderContext';
import type { Order } from '../context/OrderContext';
import { Search, MapPin, CheckCircle2, Package, ArrowRight, Truck } from 'lucide-react';

const Tracking = () => {
    const [searchParams] = useSearchParams();
    const { getOrderById } = useOrders();
    const [orderIdInput, setOrderIdInput] = useState(searchParams.get('id') || '');
    const [currentOrder, setCurrentOrder] = useState<Order | undefined>(undefined);
    const [isSearching, setIsSearching] = useState(false);

    useEffect(() => {
        const id = searchParams.get('id');
        if (id) {
            handleSearch(id);
        }
    }, [searchParams]);

    const handleSearch = async (id: string) => {
        if (!id) return;
        setIsSearching(true);
        try {
            const order = await getOrderById(id.toUpperCase());
            setCurrentOrder(order);
        } catch (error) {
            console.error("Tracking error:", error);
            setCurrentOrder(undefined);
        } finally {
            setIsSearching(false);
        }
    };

    const steps = [
        { status: 'PENDING', label: 'Placed' },
        { status: 'PROCESSED', label: 'Packed' },
        { status: 'SHIPPED', label: 'Shipped' },
        { status: 'DELIVERED', label: 'Delivered' }
    ];

    const getStatusIndex = (status: string) => {
        return steps.findIndex(s => s.status === status);
    };

    return (
        <div className="min-h-screen bg-[#f5f5f6] pt-24 pb-20">
            <div className="max-w-[900px] mx-auto px-4">
                
                {/* Search Bar */}
                <div className="mb-8 bg-white p-6 rounded-sm shadow-sm border border-[#eaeaec]">
                    <h1 className="text-[18px] font-bold text-[#282c3f] mb-4">Track Order</h1>
                    <div className="flex gap-2">
                        <div className="relative flex-1">
                            <input
                                type="text"
                                placeholder="Enter Order ID"
                                className="w-full border border-[#d4d5d9] px-4 py-3 rounded-sm text-sm outline-none focus:border-[#282c3f]"
                                value={orderIdInput}
                                onChange={(e) => setOrderIdInput(e.target.value.toUpperCase())}
                                onKeyDown={(e) => e.key === 'Enter' && handleSearch(orderIdInput)}
                            />
                        </div>
                        <button
                            onClick={() => handleSearch(orderIdInput)}
                            className="bg-[#282c3f] text-white px-8 py-3 rounded-sm font-bold text-[14px] uppercase disabled:opacity-50"
                            disabled={isSearching}
                        >
                            {isSearching ? 'Tracking...' : 'Track'}
                        </button>
                    </div>
                </div>

                {currentOrder ? (
                    <div className="space-y-6">
                        {/* Order Timeline Card */}
                        <div className="bg-white p-8 rounded-sm shadow-sm border border-[#eaeaec]">
                            <div className="flex justify-between items-start mb-8 pb-6 border-b border-[#f5f5f6]">
                                <div>
                                    <p className="text-[12px] text-[#696b79] uppercase font-bold tracking-wider">Order ID: {currentOrder.id}</p>
                                    <p className="text-[14px] text-[#282c3f] mt-1">Placed on {new Date().toLocaleDateString('en-IN')}</p>
                                </div>
                                <span className={`text-[12px] font-bold px-3 py-1 rounded-full ${currentOrder.status === 'DELIVERED' ? 'bg-[#03a685]/10 text-[#03a685]' : 'bg-[#ff905a]/10 text-[#ff905a]'}`}>
                                    {currentOrder.status}
                                </span>
                            </div>

                            {/* Horizontal Progress */}
                            <div className="flex justify-between items-center relative py-4">
                                <div className="absolute left-[5%] right-[5%] top-1/2 h-[2px] bg-[#eaeaec] -translate-y-1/2 -z-0"></div>
                                <div 
                                    className="absolute left-[5%] top-1/2 h-[2px] bg-[#20bd99] -translate-y-1/2 transition-all duration-1000 -z-0"
                                    style={{ width: `${(getStatusIndex(currentOrder.status) / (steps.length - 1)) * 90}%` }}
                                ></div>
                                
                                {steps.map((s, i) => {
                                    const isCompleted = getStatusIndex(currentOrder.status) >= i;
                                    return (
                                        <div key={i} className="flex flex-col items-center gap-2 relative z-10 bg-white px-2">
                                            <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${isCompleted ? 'bg-[#20bd99] border-[#20bd99] text-white' : 'bg-white border-[#d4d5d9] text-[#d4d5d9]'}`}>
                                                {isCompleted ? <CheckCircle2 size={16} /> : <div className="w-2 h-2 bg-current rounded-full"></div>}
                                            </div>
                                            <span className={`text-[12px] font-bold ${isCompleted ? 'text-[#282c3f]' : 'text-[#696b79]'}`}>{s.label}</span>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Items Card */}
                        <div className="bg-white p-8 rounded-sm shadow-sm border border-[#eaeaec]">
                            <h3 className="text-[14px] font-bold text-[#282c3f] uppercase mb-6 tracking-wider">Items in this order</h3>
                            <div className="space-y-6">
                                {currentOrder.items.map((item, idx) => (
                                    <div key={idx} className="flex gap-4 p-4 border border-[#f5f5f6] rounded-sm hover:shadow-md transition-shadow">
                                        <img src={item.image} className="w-16 h-20 object-cover" alt="" />
                                        <div className="flex-1">
                                            <h4 className="text-[14px] font-bold text-[#282c3f]">DRI by Driplet</h4>
                                            <p className="text-[14px] text-[#696b79] truncate">{item.name}</p>
                                            <p className="text-[12px] text-[#696b79] mt-2">Size: {item.size} • Qty: {item.quantity}</p>
                                            <p className="text-[14px] font-bold text-[#282c3f] mt-1">₹{item.price * item.quantity}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Delivery Address Card */}
                        <div className="bg-white p-8 rounded-sm shadow-sm border border-[#eaeaec]">
                            <div className="flex items-center gap-3 mb-4">
                                <MapPin size={18} className="text-[#696b79]" />
                                <h3 className="text-[14px] font-bold text-[#282c3f] uppercase tracking-wider">Delivery Address</h3>
                            </div>
                            <div className="text-[14px] text-[#282c3f] space-y-1">
                                <p className="font-bold">{currentOrder.shippingDetails.fullName}</p>
                                <p>{currentOrder.shippingDetails.address}</p>
                                <p>{currentOrder.shippingDetails.city}, {currentOrder.shippingDetails.state} - {currentOrder.shippingDetails.pinCode}</p>
                            </div>
                        </div>
                    </div>
                ) : orderIdInput && !isSearching ? (
                    <div className="py-20 text-center bg-white p-8 rounded-sm border border-[#eaeaec]">
                        <Package size={48} className="mx-auto text-[#d4d5d9] mb-4" />
                        <h2 className="text-[18px] font-bold text-[#282c3f]">Order not found</h2>
                        <p className="text-[#696b79] mt-2">We couldn't find any order with ID "{orderIdInput}"</p>
                    </div>
                ) : (
                    <div className="py-20 text-center opacity-30">
                        <Truck size={64} className="mx-auto text-[#282c3f]" />
                        <p className="text-[12px] font-bold uppercase tracking-[0.3em] mt-6">Awaiting tracking details</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Tracking;
