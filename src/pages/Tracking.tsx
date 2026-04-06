import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSearchParams } from 'react-router-dom';
import { useOrders } from '../context/OrderContext';
import type { Order } from '../context/OrderContext';
import { Search, Package, Truck, CheckCircle2, Shield, MapPin, Activity } from 'lucide-react';

const Tracking = () => {
    const [searchParams] = useSearchParams();
    const { getOrderById } = useOrders();
    const [orderIdInput, setOrderIdInput] = useState(searchParams.get('id') || '');
    const [currentOrder, setCurrentOrder] = useState<Order | undefined>(undefined);
    const [isSearching, setIsSearching] = useState(false);

    useEffect(() => {
        if (searchParams.get('id')) {
            handleSearch(searchParams.get('id')!);
        }
    }, [searchParams]);

    const handleSearch = (id: string) => {
        setIsSearching(true);
        setTimeout(() => {
            const order = getOrderById(id.toUpperCase());
            setCurrentOrder(order);
            setIsSearching(false);
        }, 1200);
    };

    const steps = [
        { status: 'PENDING', label: 'ORDER_LODGED', icon: <Package size={16} /> },
        { status: 'PROCESSED', label: 'PAYMENT_VERIFIED', icon: <Shield size={16} /> },
        { status: 'SHIPPED', label: 'IN_TRANSIT', icon: <Truck size={16} /> },
        { status: 'DELIVERED', label: 'DELIVERED', icon: <CheckCircle2 size={16} /> }
    ];

    const getStatusIndex = (status: string) => {
        return steps.findIndex(s => s.status === status);
    };

    return (
        <div className="min-h-screen bg-white pt-48 pb-32">
            <div className="container-wide max-w-5xl">
                {/* TRACKING_HEADER */}
                <div className="mb-24 border-b border-black/5 pb-12">
                   <motion.div
                     initial={{ opacity: 0, y: 20 }}
                     animate={{ opacity: 1, y: 0 }}
                     transition={{ duration: 0.8 }}
                   >
                     <span className="mono font-bold text-[10px] tracking-[0.4em] text-stone-400 block mb-4 uppercase">LOGISTICS_TUNNEL_v1.0</span>
                     <h1 className="h1 lowercase">/ Track_Order</h1>
                   </motion.div>
                </div>

                {/* TRACKING_INPUT_NODE */}
                <div className="bg-stone-50 border border-black/5 p-12 mb-20">
                    <div className="relative group max-w-3xl mx-auto flex gap-6">
                        <div className="relative flex-1">
                            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-stone-300" size={20} />
                            <input
                                type="text"
                                placeholder="ENTER_ORDER_ID (DRP-XXXXX)"
                                className="w-full bg-white border border-stone-200 py-6 pl-16 pr-8 mono text-xs font-bold uppercase tracking-widest focus:outline-none focus:border-black transition-all"
                                value={orderIdInput}
                                onChange={(e) => setOrderIdInput(e.target.value.toUpperCase())}
                                onKeyDown={(e) => e.key === 'Enter' && handleSearch(orderIdInput)}
                            />
                        </div>
                        <button
                            onClick={() => handleSearch(orderIdInput)}
                            className="bg-black text-white px-12 py-6 mono font-bold text-[11px] tracking-widest hover:bg-stone-900 transition-colors uppercase disabled:opacity-50"
                            disabled={isSearching}
                        >
                            {isSearching ? 'SCANNING' : 'SCAN'}
                        </button>
                    </div>
                </div>

                <AnimatePresence mode="wait">
                    {currentOrder ? (
                        <motion.div
                            key="tracking-data"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="space-y-16"
                        >
                            {/* LOGISTICS_DASHBOARD */}
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
                                {/* TIMELINE_VISUAL */}
                                <div className="lg:col-span-8 bg-white border border-black/5 p-12 space-y-16">
                                    <div className="flex justify-between items-center mb-12">
                                        <div className="space-y-2">
                                           <span className="mono text-[10px] font-bold text-stone-300 uppercase">CURRENT_STATUS</span>
                                           <h2 className="text-4xl font-black italic tracking-tighter uppercase leading-none">{currentOrder.status}</h2>
                                        </div>
                                        <div className="text-right">
                                           <span className="mono text-[10px] font-bold text-stone-300 uppercase block mb-1">ID_REF</span>
                                           <p className="mono font-black text-sm">{currentOrder.id}</p>
                                        </div>
                                    </div>

                                    {/* VERTICAL_TIMELINE */}
                                    <div className="space-y-12 pl-4">
                                        {steps.map((s, i) => {
                                            const isActive = getStatusIndex(currentOrder.status) >= i;
                                            const isLast = i === steps.length - 1;

                                            return (
                                                <div key={i} className="relative flex gap-12 group">
                                                    {!isLast && (
                                                        <div className={`absolute left-[7px] top-4 w-[1px] h-20 transition-all duration-1000 ${isActive ? 'bg-black' : 'bg-stone-100'}`} />
                                                    )}
                                                    <div className={`w-4 h-4 rounded-full border-2 mt-1 relative z-10 transition-all duration-700 ${isActive ? 'bg-black border-black scale-125 shadow-xl' : 'bg-white border-stone-100'}`} />
                                                    <div className="space-y-2 pb-8">
                                                        <span className={`mono text-[11px] font-bold tracking-widest uppercase transition-colors ${isActive ? 'text-black' : 'text-stone-300'}`}>
                                                            {s.label}
                                                        </span>
                                                        <p className="mono text-[9px] font-medium text-stone-300 uppercase block">NODE_{i.toString().padStart(2, '0')} // AUTO_VERIFIED</p>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>

                                    <div className="pt-12 border-t border-black/5 flex items-center gap-6">
                                         <MapPin size={18} className="text-stone-300" />
                                         <div className="space-y-1">
                                             <span className="mono text-[9px] font-bold text-stone-300 tracking-widest uppercase">LAST_KNOWN_LOC</span>
                                             <p className="text-sm font-black uppercase italic tracking-tighter">{currentOrder.shippingDetails.city} HUB_LOGISTICS // SECTOR_01</p>
                                         </div>
                                    </div>
                                </div>

                                {/* META_SIDEBAR */}
                                <div className="lg:col-span-4 space-y-12">
                                    <div className="bg-stone-50 border border-black/5 p-10 space-y-10">
                                        <span className="mono text-[10px] font-bold tracking-[0.4em] text-stone-300 uppercase block border-b border-black/5 pb-4">ORDER_RECAP</span>
                                        <div className="space-y-6">
                                            {currentOrder.items.map(item => (
                                                <div key={item.id} className="flex justify-between items-center group">
                                                    <div className="flex items-center gap-4">
                                                        <div className="w-10 aspect-[3/4] bg-stone-200 grayscale overflow-hidden">
                                                            <img src={item.image} className="w-full h-full object-cover" />
                                                        </div>
                                                        <span className="mono text-[10px] font-bold uppercase tracking-widest">{item.name} <span className="text-stone-300">x{item.quantity}</span></span>
                                                    </div>
                                                    <span className="mono text-[11px] font-bold">${(item.price * item.quantity).toFixed(2)}</span>
                                                </div>
                                            ))}
                                        </div>
                                        <div className="pt-6 border-t border-black/5 flex justify-between items-end">
                                            <span className="mono text-[9px] font-bold text-stone-300">TOTAL</span>
                                            <span className="text-3xl font-black italic tracking-tighter">${currentOrder.total.toFixed(2)}</span>
                                        </div>
                                    </div>

                                    <div className="bg-black text-white p-10 flex flex-col justify-center items-center text-center space-y-8">
                                         <Activity size={32} className="text-stone-500 animate-pulse" />
                                         <p className="mono text-[10px] font-bold text-stone-400 tracking-widest uppercase leading-loose italic">
                                             LIVESTREAM_CONNECTED. <br /> REFRESH_ASYNC_3600S.
                                         </p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ) : orderIdInput && !isSearching ? (
                        <motion.div
                            key="no-data"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="py-48 flex flex-col items-center bg-stone-50 border border-black/5"
                        >
                            <h2 className="text-xl font-black tracking-tighter uppercase text-stone-400 mb-4 italic">IDENTIFIER_FAILED</h2>
                            <p className="mono text-[10px] font-bold uppercase tracking-[0.4em] text-stone-300">SEARCHING_INDEX_RETRY_REQUIRED</p>
                        </motion.div>
                    ) : (
                        <div className="py-48 flex flex-col items-center justify-center opacity-10">
                            <Package size={64} strokeWidth={1.5} className="mb-6" />
                            <p className="mono text-[10px] font-bold tracking-[1em] uppercase">SYSTEM_IDLE</p>
                        </div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default Tracking;
