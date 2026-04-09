import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useOrders } from '../context/OrderContext';
import { ShieldCheck, Truck, CreditCard, ChevronLeft, ShoppingBag, ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const Checkout = () => {
    const { cart, subtotal, clearCart } = useCart();
    const { placeOrder } = useOrders();
    const navigate = useNavigate();

    const [shipping, setShipping] = useState({
        fullName: '',
        email: '',
        address: '',
        city: '',
        state: '',
        pinCode: ''
    });

    const [paymentMethod, setPaymentMethod] = useState('card');

    const shippingCost = subtotal > 1999 ? 0 : 150;
    const total = subtotal + shippingCost;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const orderId = placeOrder(cart, total, shipping);
        clearCart();
        navigate(`/order-success?id=${orderId}`);
    };

    if (cart.length === 0) {
        return (
            <div className="min-h-screen pt-48 flex items-center justify-center bg-white">
                <div className="text-center space-y-10 max-w-md px-10">
                    <div className="w-32 h-32 bg-slate-50 rounded-full flex items-center justify-center mx-auto text-slate-200">
                       <ShoppingBag size={64} />
                    </div>
                    <div className="space-y-4">
                        <h2 className="h2 tracking-ultra-tight">Your bag is empty.</h2>
                        <p className="text-slate-500 font-medium">Add some unique pieces to your collection before checking out.</p>
                    </div>
                    <Link to="/shop" className="btn-primary w-full py-5 inline-flex items-center justify-center gap-3">
                        <ChevronLeft size={20} />
                        Back to Shop
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white pt-48 pb-32">
            <div className="container-wide">
                <div className="max-w-7xl mx-auto">
                    {/* PAGE HEADER */}
                    <div className="mb-20 flex flex-col md:flex-row justify-between items-end gap-10">
                        <div className="space-y-6">
                           <span className="text-[10px] font-black tracking-[0.5em] text-indigo-700 uppercase">Step 02 / Payment & Logistics</span>
                           <h1 className="h1 tracking-ultra-tight">Checkout.</h1>
                        </div>
                        <Link to="/cart" className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 hover:text-indigo-700 transition-colors flex items-center gap-2 pb-2 border-b border-slate-100">
                           <ChevronLeft size={14} /> BACK TO SELECTION
                        </Link>
                    </div>

                    <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-20">
                        {/* LEFT: Shipping & Payment */}
                        <div className="lg:col-span-7 space-y-16">
                            {/* Shipping Section */}
                            <div className="space-y-10">
                                <div className="flex items-center gap-6">
                                    <div className="w-14 h-14 bg-slate-50 text-indigo-700 rounded-[1.25rem] flex items-center justify-center border border-slate-100">
                                        <Truck size={24} />
                                    </div>
                                    <div className="space-y-1">
                                       <h2 className="text-2xl font-black tracking-ultra-tight">Shipping Information</h2>
                                       <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Where should we deliver your curation?</p>
                                    </div>
                                </div>
                                
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-10 bg-slate-50/50 rounded-[3rem] border border-slate-100">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                                        <input 
                                            required 
                                            type="text" 
                                            className="w-full bg-white px-6 py-4 rounded-2xl border border-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 font-bold text-slate-900 transition-all" 
                                            placeholder="John Doe"
                                            value={shipping.fullName}
                                            onChange={(e) => setShipping({...shipping, fullName: e.target.value})}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                                        <input 
                                            required 
                                            type="email" 
                                            className="w-full bg-white px-6 py-4 rounded-2xl border border-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 font-bold text-slate-900 transition-all" 
                                            placeholder="john@example.com"
                                            value={shipping.email}
                                            onChange={(e) => setShipping({...shipping, email: e.target.value})}
                                        />
                                    </div>
                                    <div className="md:col-span-2 space-y-2">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Street Address</label>
                                        <input 
                                            required 
                                            type="text" 
                                            className="w-full bg-white px-6 py-4 rounded-2xl border border-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 font-bold text-slate-900 transition-all" 
                                            placeholder="123 Signature Street, Floor 4"
                                            value={shipping.address}
                                            onChange={(e) => setShipping({...shipping, address: e.target.value})}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">City</label>
                                        <input 
                                            required 
                                            type="text" 
                                            className="w-full bg-white px-6 py-4 rounded-2xl border border-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 font-bold text-slate-900 transition-all" 
                                            placeholder="Mumbai"
                                            value={shipping.city}
                                            onChange={(e) => setShipping({...shipping, city: e.target.value})}
                                        />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">State</label>
                                            <input 
                                                required 
                                                type="text" 
                                                className="w-full bg-white px-6 py-4 rounded-2xl border border-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 font-bold text-slate-900 transition-all" 
                                                placeholder="MH"
                                                value={shipping.state}
                                                onChange={(e) => setShipping({...shipping, state: e.target.value})}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">PIN Code</label>
                                            <input 
                                                required 
                                                type="text" 
                                                className="w-full bg-white px-6 py-4 rounded-2xl border border-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 font-bold text-slate-900 transition-all" 
                                                placeholder="400001"
                                                value={shipping.pinCode}
                                                onChange={(e) => setShipping({...shipping, pinCode: e.target.value})}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Payment Section */}
                            <div className="space-y-10">
                                <div className="flex items-center gap-6">
                                    <div className="w-14 h-14 bg-slate-50 text-indigo-700 rounded-[1.25rem] flex items-center justify-center border border-slate-100">
                                        <CreditCard size={24} />
                                    </div>
                                    <div className="space-y-1">
                                       <h2 className="text-2xl font-black tracking-ultra-tight">Method of Payment</h2>
                                       <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Select your preferred secure transaction method</p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div 
                                        onClick={() => setPaymentMethod('card')}
                                        className={`p-8 rounded-[2.5rem] border-2 cursor-pointer transition-all relative group overflow-hidden ${
                                            paymentMethod === 'card' 
                                            ? 'border-indigo-700 bg-white shadow-xl shadow-indigo-600/10' 
                                            : 'border-slate-50 bg-slate-50 hover:bg-white hover:border-slate-200'
                                        }`}
                                    >
                                        <div className="flex justify-between items-start mb-6">
                                            <CreditCard size={32} className={paymentMethod === 'card' ? 'text-indigo-700' : 'text-slate-300'} />
                                            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                                                paymentMethod === 'card' ? 'border-indigo-700 bg-indigo-700 text-white' : 'border-slate-200'
                                            }`}>
                                                {paymentMethod === 'card' && <CheckCircle2 size={16} />}
                                            </div>
                                        </div>
                                        <h3 className={`text-xl font-black ${paymentMethod === 'card' ? 'text-slate-900' : 'text-slate-400'}`}>Card Payment</h3>
                                        <p className={`text-[10px] font-bold uppercase tracking-widest mt-2 ${paymentMethod === 'card' ? 'text-indigo-700' : 'text-slate-400'}`}>128-bit Encrypted</p>
                                    </div>

                                    <div 
                                        onClick={() => setPaymentMethod('cod')}
                                        className={`p-8 rounded-[2.5rem] border-2 cursor-pointer transition-all relative group overflow-hidden ${
                                            paymentMethod === 'cod' 
                                            ? 'border-indigo-700 bg-white shadow-xl shadow-indigo-600/10' 
                                            : 'border-slate-50 bg-slate-50 hover:bg-white hover:border-slate-200'
                                        }`}
                                    >
                                        <div className="flex justify-between items-start mb-6">
                                            <div className={`text-3xl font-black italic rounded-full ${paymentMethod === 'cod' ? 'text-indigo-700' : 'text-slate-300'}`}>₹</div>
                                            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                                                paymentMethod === 'cod' ? 'border-indigo-700 bg-indigo-700 text-white' : 'border-slate-200'
                                            }`}>
                                                {paymentMethod === 'cod' && <CheckCircle2 size={16} />}
                                            </div>
                                        </div>
                                        <h3 className={`text-xl font-black ${paymentMethod === 'cod' ? 'text-slate-900' : 'text-slate-400'}`}>Cash on Delivery</h3>
                                        <p className={`text-[10px] font-bold uppercase tracking-widest mt-2 ${paymentMethod === 'cod' ? 'text-indigo-700' : 'text-slate-400'}`}>Pay at your doorstep</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* RIGHT: Order Summary */}
                        <div className="lg:col-span-5">
                            <div className="bg-white p-12 rounded-[3rem] shadow-premium border border-slate-100 sticky top-48">
                                <h2 className="text-2xl font-black tracking-ultra-tight mb-12">Order Summary</h2>
                                
                                <div className="space-y-8 max-h-[400px] overflow-y-auto pr-4 mb-12 thin-scrollbar scroll-smooth">
                                    {cart.map((item, idx) => (
                                        <motion.div 
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: idx * 0.1 }}
                                            key={`${item.id}-${item.size}`} 
                                            className="flex gap-6 items-center"
                                        >
                                            <div className="w-24 aspect-[3/4] bg-slate-50 rounded-2xl overflow-hidden flex-shrink-0 group">
                                                <img src={item.image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={item.name} />
                                            </div>
                                            <div className="flex-1 space-y-2">
                                                <h4 className="font-black text-slate-900 tracking-tight">{item.name}</h4>
                                                <div className="flex items-center gap-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                                   <span>Qty: {item.quantity}</span>
                                                   <span className="w-1 h-1 bg-slate-200 rounded-full"></span>
                                                   <span>Size: {item.size}</span>
                                                </div>
                                                <p className="font-black text-slate-900 text-lg">₹{item.price * item.quantity}</p>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>

                                <div className="space-y-6 pt-10 border-t border-slate-50 mb-12">
                                    <div className="flex justify-between items-center">
                                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Subtotal</span>
                                        <span className="text-sm font-black text-slate-900">₹{subtotal}</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Premium Shipping</span>
                                        <span className={shippingCost === 0 ? 'text-indigo-700 text-[10px] font-black uppercase tracking-widest' : 'text-sm font-black text-slate-900'}>
                                           {shippingCost > 0 ? `₹${shippingCost}` : 'COMPLIMENTARY'}
                                        </span>
                                    </div>
                                    <div className="pt-8 border-t border-slate-50 flex justify-between items-end pb-2">
                                        <div className="space-y-1">
                                           <span className="text-[10px] font-black text-slate-900 uppercase tracking-widest">Grand Total</span>
                                           <p className="text-[8px] text-slate-400 font-bold uppercase tracking-widest">Inclusive of all taxes</p>
                                        </div>
                                        <span className="text-4xl font-black text-slate-900 leading-none tracking-ultra-tight">₹{total}</span>
                                    </div>
                                </div>

                                <div className="space-y-6">
                                    <button 
                                        type="submit" 
                                        className="btn-primary w-full py-5 text-xl flex items-center justify-center gap-3 shadow-xl shadow-indigo-600/20 active:scale-95 group"
                                    >
                                        Place Order <ArrowRight size={22} className="group-hover:translate-x-1 transition-transform" />
                                    </button>
                                    
                                    <div className="flex items-center justify-center gap-3 p-4 bg-slate-50 rounded-2xl">
                                       <ShieldCheck size={20} className="text-indigo-700" />
                                       <span className="text-[10px] font-black text-slate-900 uppercase tracking-widest">Secure Premium Checkout</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
