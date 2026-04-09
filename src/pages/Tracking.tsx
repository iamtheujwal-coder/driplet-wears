import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSearchParams, Link } from 'react-router-dom';
import { useOrders } from '../context/OrderContext';
import type { Order } from '../context/OrderContext';
import { Search, Truck, MapPin, CheckCircle2, Circle, AlertCircle, ShoppingBag, Clock, Package, ArrowRight, ShieldCheck, CreditCard } from 'lucide-react';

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

    const handleSearch = (id: string) => {
        if (!id) return;
        setIsSearching(true);
        // Simulate network delay
        setTimeout(() => {
            const order = getOrderById(id.toUpperCase());
            setCurrentOrder(order);
            setIsSearching(false);
        }, 800);
    };

    const steps = [
        { status: 'PENDING', label: 'Order Confirmed', desc: 'Processing your request in our Mumbai studio' },
        { status: 'PROCESSED', label: 'Quality Check', desc: 'Meticulous inspection and premium packaging' },
        { status: 'SHIPPED', label: 'In Transit', desc: 'Securely dispatched with our logistics partner' },
        { status: 'DELIVERED', label: 'Delivered', desc: 'Hand-delivered to your destination' }
    ];

    const getStatusIndex = (status: string) => {
        return steps.findIndex(s => s.status === status);
    };

    return (
        <div className="min-h-screen bg-white pt-48 pb-32 relative overflow-hidden">
            {/* Background Decorative Element */}
             <div className="absolute top-0 right-0 w-[60%] h-full bg-slate-50 -z-0 rounded-l-[10rem] opacity-50 blur-3xl pointer-events-none"></div>

            <div className="container-wide relative z-10 px-6">
                {/* Header */}
                <div className="mb-16 max-w-3xl">
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="inline-flex items-center gap-3 px-4 py-1.5 bg- param($m) $m.Value -replace 'blue-', 'indigo-'  text-indigo-700 rounded-full text-[10px] font-black uppercase tracking-widest mb-6"
                    >
                      <Package size={14} />
                      Logistics Hub
                    </motion.div>
                    <h1 className="h1 tracking-ultra-tight">
                        Track Your <br />
                        <span className="text-indigo-700">Premium Drop.</span>
                    </h1>
                    <p className="text-xl text-slate-500 font-medium max-w-xl leading-relaxed mt-6">
                        Enter your unique tracking code below to monitor every stage of your order's journey from our design studio to your door.
                    </p>
                </div>

                {/* Search Bar - Modern & Minimal */}
                <div className="max-w-4xl mb-24">
                    <div className="bg-white p-2 rounded-[2rem] shadow-premium flex flex-col md:flex-row gap-2 border border-slate-50">
                        <div className="relative flex-1 group">
                            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-indigo-700 transition-colors" size={22} />
                            <input
                                type="text"
                                placeholder="Order Identifier (e.g. DRP-77291)"
                                className="w-full bg-transparent border-none py-6 pl-16 pr-8 rounded-2xl font-bold text-slate-900 focus:outline-none placeholder:text-slate-300 placeholder:font-medium"
                                value={orderIdInput}
                                onChange={(e) => setOrderIdInput(e.target.value.toUpperCase())}
                                onKeyDown={(e) => e.key === 'Enter' && handleSearch(orderIdInput)}
                            />
                        </div>
                        <button
                            onClick={() => handleSearch(orderIdInput)}
                            className="btn-primary px-12 py-6 rounded-2xl text-lg flex items-center justify-center gap-3 active:scale-[0.98] transition-all disabled:opacity-70 whitespace-nowrap"
                            disabled={isSearching}
                        >
                            {isSearching ? (
                                <span className="flex items-center gap-3">
                                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                    Locating...
                                </span>
                            ) : (
                                <>
                                    Locate Order
                                    <ArrowRight size={20} />
                                </>
                            )}
                        </button>
                    </div>
                </div>

                <AnimatePresence mode="wait">
                    {currentOrder ? (
                        <motion.div
                            key="tracking-data"
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.98 }}
                            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
                            className="grid grid-cols-1 lg:grid-cols-12 gap-16"
                        >
                            {/* Main Tracking View */}
                            <div className="lg:col-span-8 space-y-12">
                                <div className="bg-white p-10 md:p-16 rounded-[4rem] shadow-premium border border-slate-50">
                                    <div className="flex flex-wrap justify-between items-start gap-8 mb-16 pb-10 border-b border-slate-100">
                                        <div className="space-y-2">
                                           <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">ORDER IDENTIFIER</p>
                                           <h2 className="text-4xl font-black text-slate-900 tracking-tight leading-none uppercase">{currentOrder.id}</h2>
                                           <p className="text-sm font-medium text-slate-400">Placed on {new Date().toLocaleDateString('en-IN', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
                                        </div>
                                        <div className="flex flex-col items-end gap-3">
                                           <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">CURRENT STATUS</p>
                                           <span className="px-5 py-2.5 bg- param($m) $m.Value -replace 'blue-', 'indigo-'  text-indigo-700 rounded-full text-xs font-black uppercase tracking-widest ring-1 ring- param($m) $m.Value -replace 'blue-', 'indigo-' /50">
                                              {currentOrder.status}
                                           </span>
                                        </div>
                                    </div>

                                    {/* Timeline - Editorial Vertical Style */}
                                    <div className="space-y-0 relative ml-8">
                                        <div className="absolute left-[19px] top-4 bottom-4 w-[2px] bg-slate-50 rounded-full"></div>
                                        {steps.map((s, i) => {
                                            const statusIndex = getStatusIndex(currentOrder.status);
                                            const isCompleted = statusIndex >= i;
                                            const isLast = i === steps.length - 1;
                                            const isCurrent = currentOrder.status === s.status;

                                            return (
                                                <div key={i} className={`flex gap-12 group relative ${!isLast ? 'pb-16' : ''}`}>
                                                    <div className="relative flex-shrink-0">
                                                       <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-1000 z-10 relative ${isCompleted ? 'bg-indigo-700 text-white shadow-xl shadow-indigo-600/20' : 'bg-slate-50 text-slate-300'}`}>
                                                          {isCompleted ? <CheckCircle2 size={20} strokeWidth={3} /> : <Circle size={10} fill="currentColor" />}
                                                       </div>
                                                       {isCompleted && !isLast && (
                                                           <motion.div 
                                                               initial={{ height: 0 }}
                                                               animate={{ height: 'calc(100% + 1.5rem)' }}
                                                               transition={{ duration: 1.5, ease: "easeInOut" }}
                                                               className="absolute left-1/2 -translate-x-1/2 top-10 w-[2px] bg-indigo-700 z-0"
                                                           />
                                                       )}
                                                    </div>
                                                    
                                                    <div className={`flex-1 transition-all duration-700 ${isCurrent ? 'translate-x-4 opacity-100' : isCompleted ? 'opacity-100' : 'opacity-40'}`}>
                                                        <h3 className={`text-base font-black uppercase tracking-widest mb-1.5 ${isCompleted ? 'text-slate-900' : 'text-slate-400'}`}>
                                                            {s.label}
                                                        </h3>
                                                        <p className="text-sm font-medium text-slate-400 leading-relaxed max-w-md">
                                                            {s.desc}
                                                        </p>
                                                        {isCurrent && (
                                                            <motion.div 
                                                                initial={{ opacity: 0, x: -10 }}
                                                                animate={{ opacity: 1, x: 0 }}
                                                                className="mt-4 inline-flex items-center gap-2 px-3 py-1 bg-green-50 text-green-600 rounded-lg text-[10px] font-black uppercase tracking-widest"
                                                            >
                                                               <Clock size={12} />
                                                               Actionable Now
                                                            </motion.div>
                                                        )}
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>

                                    {/* Destination Details */}
                                    <div className="mt-16 p-8 bg-slate-50 rounded-[2.5rem] grid grid-cols-1 md:grid-cols-2 gap-12 border border-slate-100/50">
                                         <div className="flex items-center gap-6">
                                            <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-premium-sm text-indigo-700 shrink-0">
                                               <MapPin size={24} />
                                            </div>
                                            <div>
                                                <p className="text-[9px] font-black text-slate-400 tracking-[0.2em] uppercase mb-1">DESTINATION HUB</p>
                                                <p className="text-xl font-bold text-slate-900 tracking-tight leading-none uppercase">
                                                    {currentOrder.shippingDetails.city}, {currentOrder.shippingDetails.state}
                                                </p>
                                                <p className="text-xs font-bold text-slate-400 mt-2 tracking-widest">{currentOrder.shippingDetails.pinCode}</p>
                                            </div>
                                         </div>
                                         <div className="flex items-center gap-6">
                                            <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-premium-sm text-indigo-700 shrink-0">
                                               <ShieldCheck size={24} />
                                            </div>
                                            <div>
                                                <p className="text-[9px] font-black text-slate-400 tracking-[0.2em] uppercase mb-1">PROTECTION</p>
                                                <p className="text-xl font-bold text-slate-900 tracking-tight leading-none uppercase">
                                                    Insured Drop
                                                </p>
                                                <p className="text-xs font-bold text-slate-400 mt-2 tracking-widest">SECURE_VERIFIED_V.01</p>
                                            </div>
                                         </div>
                                    </div>
                                </div>
                            </div>

                            {/* Sidebar Summary - High End */}
                            <div className="lg:col-span-4">
                                <div className="bg-white p-10 rounded-[3rem] shadow-premium border border-slate-50 sticky top-32">
                                    <div className="flex items-center justify-between mb-10 pb-6 border-b border-slate-100">
                                        <div className="flex items-center gap-3">
                                            <ShoppingBag size={20} className="text-indigo-700" />
                                            <h3 className="text-xl font-black text-slate-900 tracking-tight">Curation</h3>
                                        </div>
                                        <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">{currentOrder.items.length} Elements</span>
                                    </div>
                                    
                                    <div className="space-y-8 mb-10 max-h-[35vh] overflow-y-auto pr-4 scrollbar-hidden">
                                        {currentOrder.items.map((item, idx) => (
                                            <div key={idx} className="flex gap-6 items-center group">
                                                <div className="w-20 aspect-[3/4] bg-slate-50 rounded-2xl overflow-hidden shadow-sm flex-shrink-0 border border-slate-100 relative group-hover:scale-105 transition-transform duration-500">
                                                    <img src={item.image} className="w-full h-full object-cover" />
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                   <p className="text-sm font-black text-slate-900 tracking-tight truncate uppercase leading-none mb-2">{item.name}</p>
                                                   <div className="flex flex-col gap-1.5">
                                                      <div className="flex justify-between items-center">
                                                         <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">S: {item.size} • Q: {item.quantity}</span>
                                                         <span className="text-sm font-black text-slate-900 tracking-tight">₹{item.price * item.quantity}</span>
                                                      </div>
                                                   </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="pt-8 border-t border-slate-100 space-y-4">
                                        <div className="flex justify-between items-center text-slate-400 font-black text-[10px] uppercase tracking-widest">
                                            <span>Sub-Total</span>
                                            <span className="text-slate-900 text-sm tracking-tight">₹{currentOrder.total}</span>
                                        </div>
                                        <div className="flex justify-between items-center text-slate-400 font-black text-[10px] uppercase tracking-widest">
                                            <span>Logistics</span>
                                            <span className="text-indigo-700 text-[10px]">COMPLIMENTARY</span>
                                        </div>
                                        <div className="flex justify-between items-center pt-6 border-t border-slate-100">
                                            <span className="text-xs font-black text-slate-900 uppercase tracking-[0.2em]">Total Investment</span>
                                            <span className="text-3xl font-black text-indigo-700 tracking-tighter leading-none">₹{currentOrder.total}</span>
                                        </div>
                                    </div>

                                    <Link to="/shop" className="mt-10 btn-secondary w-full py-5 text-sm uppercase tracking-widest flex items-center justify-center gap-3">
                                        Continue Curation
                                        <ArrowRight size={18} />
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    ) : orderIdInput && !isSearching ? (
                        <motion.div
                            key="no-data"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="py-32 flex flex-col items-center bg-white shadow-premium rounded-[4rem] border border-slate-50 text-center px-10 max-w-4xl mx-auto"
                        >
                            <div className="w-24 h-24 bg-red-50 text-red-500 rounded-3xl flex items-center justify-center mb-10 rotate-3 shadow-lg shadow-red-200/20">
                                <AlertCircle size={48} />
                            </div>
                            <h2 className="text-4xl font-black text-slate-900 tracking-tight mb-4">Drop Not Located.</h2>
                            <p className="text-lg text-slate-500 font-medium max-w-md mb-12 leading-relaxed">
                                We couldn't find an active order for <span className="text-slate-900 font-bold">"{orderIdInput}"</span>. Please verification your identifier and retry your search.
                            </p>
                            <button 
                                onClick={() => { setOrderIdInput(''); handleSearch(''); }}
                                className="btn-primary px-12 py-5 text-lg rounded-2xl shadow-xl shadow-indigo-600/10 active:scale-95 transition-all"
                            >
                                Clear and Search Again
                            </button>
                        </motion.div>
                    ) : (
                        <div className="py-48 flex flex-col items-center justify-center text-slate-100">
                            <motion.div 
                                animate={{ 
                                    scale: [1, 1.05, 1],
                                    rotate: [0, 5, -5, 0]
                                }}
                                transition={{ duration: 10, repeat: Infinity }}
                                className="relative"
                            >
                                <Clock size={120} strokeWidth={0.5} className="mb-10 opacity-30" />
                                <motion.div 
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                                    className="absolute inset-0 flex items-center justify-center"
                                >
                                    <div className="w-1 h-12 bg-indigo-700/20 rounded-full origin-bottom mb-12"></div>
                                </motion.div>
                            </motion.div>
                            <p className="text-sm font-black uppercase tracking-[0.5em] text-slate-300">Awaiting Order Identifier</p>
                            <div className="flex gap-4 mt-8 opacity-20 grayscale">
                                <CreditCard size={20} />
                                <ShieldCheck size={20} />
                                <Truck size={20} />
                            </div>
                        </div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default Tracking;
