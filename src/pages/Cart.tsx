import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, X, Minus, Plus, ArrowRight, ShieldCheck, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, subtotal } = useCart();

  return (
    <div className="min-h-screen bg-white pt-48 pb-32">
      <div className="container-wide">
        
        {/* PAGE HEADER */}
        <div className="mb-20 flex flex-col md:flex-row justify-between items-end gap-10">
            <div className="space-y-6">
               <span className="text-[10px] font-black tracking-[0.5em] text-indigo-700 uppercase">Driplet / Checkout Process</span>
               <h1 className="h1 tracking-ultra-tight">Your Selection.</h1>
               <p className="text-xl text-slate-500 font-medium">
                 {cart.length === 0 ? 'Your shopping bag is currently empty.' : `You have curated ${cart.length} signature pieces in your bag.`}
               </p>
            </div>
            {cart.length > 0 && (
               <Link to="/shop" className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 hover:text-indigo-700 transition-colors flex items-center gap-2 pb-2 border-b border-slate-100">
                  <ArrowRight size={14} className="rotate-180" /> CONTINUE CURATING
               </Link>
            )}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-20 items-start">
          {/* CART ITEMS */}
          <div className="xl:col-span-8">
            <AnimatePresence mode="popLayout">
              {cart.length > 0 ? (
                <div className="space-y-10">
                  {cart.map((item, idx) => (
                    <motion.div 
                      key={`${item.id}-${item.size}`}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.8, delay: idx * 0.05, ease: [0.23, 1, 0.32, 1] }}
                      className="flex flex-col md:flex-row gap-10 relative group pb-10 border-b border-slate-50 last:border-0"
                    >
                      {/* Product Image */}
                      <div className="w-full md:w-56 aspect-[3/4] bg-slate-50 rounded-[2.5rem] overflow-hidden flex-shrink-0 group cursor-pointer">
                        <img 
                          src={item.image} 
                          alt={item.name} 
                          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                        />
                      </div>
                      
                      {/* Product Info */}
                      <div className="flex-1 flex flex-col justify-between py-2">
                        <div className="space-y-6">
                           <div className="flex justify-between items-start">
                              <div className="space-y-3">
                                <span className="text-[10px] font-black text-indigo-700 uppercase tracking-widest">{item.category}</span>
                                <Link to={`/product/${item.id}`} className="block">
                                   <h3 className="text-3xl font-black text-slate-900 hover:text-indigo-700 transition-colors tracking-tight">{item.name}</h3>
                                </Link>
                                <div className="flex items-center gap-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                   <span className="px-3 py-1 bg-slate-50 rounded-full border border-slate-100">Size: {item.size}</span>
                                   <span className="px-3 py-1 bg-slate-50 rounded-full border border-slate-100">Unit: ₹{item.price}</span>
                                </div>
                              </div>
                              <button 
                                onClick={() => removeFromCart(item.id, item.size)}
                                className="w-12 h-12 bg-slate-50 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-full flex items-center justify-center transition-all active:scale-90"
                              >
                                <X size={20} />
                              </button>
                           </div>
                        </div>

                        <div className="flex justify-between items-end mt-12 bg-slate-50/50 p-6 rounded-[2rem] border border-slate-50">
                          {/* Quantity Stepper */}
                          <div className="flex items-center bg-white rounded-2xl overflow-hidden border border-slate-100 p-1">
                            <button 
                              onClick={() => updateQuantity(item.id, -1, item.size)}
                              className="w-10 h-10 flex items-center justify-center hover:bg-slate-50 text-slate-400 hover:text-slate-900 transition-colors"
                              disabled={item.quantity <= 1}
                            >
                              <Minus size={16} />
                            </button>
                            <span className="w-10 text-center font-black text-slate-900 text-lg">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.id, 1, item.size)}
                              className="w-10 h-10 flex items-center justify-center hover:bg-slate-50 text-slate-400 hover:text-slate-900 transition-colors"
                            >
                              <Plus size={16} />
                            </button>
                          </div>
                          
                          <div className="text-right">
                             <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Subtotal</p>
                             <p className="text-3xl font-black text-slate-900 leading-none tracking-ultra-tight">₹{item.price * item.quantity}</p>
                           </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="py-40 flex flex-col items-center justify-center text-center px-6">
                   <div className="w-32 h-32 bg-slate-50 rounded-full flex items-center justify-center mb-10 text-slate-200">
                      <ShoppingBag size={64} />
                   </div>
                   <h2 className="h2 tracking-ultra-tight mb-4">Your Bag is Empty.</h2>
                   <p className="text-slate-500 font-medium mb-12 max-w-sm">Elevate your wardrobe with our latest engineered silhouettes and premium fabrics.</p>
                   <Link to="/shop" className="btn-primary px-12 py-5 flex items-center gap-3">
                      Start Curating
                      <ArrowRight size={20} />
                   </Link>
                </div>
              )}
            </AnimatePresence>
          </div>

          {/* SUMMARY SIDEBAR */}
          <div className="xl:col-span-4">
            <div className="bg-white p-10 rounded-[3rem] shadow-premium border border-slate-100 lg:sticky lg:top-48 space-y-10">
                <div className="flex items-center justify-between">
                   <h2 className="text-2xl font-black tracking-ultra-tight">Order Summary</h2>
                   <Star size={20} className="text-indigo-700 animate-pulse" />
                </div>
                
                <div className="space-y-6">
                   <div className="flex justify-between items-center">
                     <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Subtotal</span>
                     <span className="text-sm font-black text-slate-900">₹{subtotal}</span>
                   </div>
                   <div className="flex justify-between items-center">
                     <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Premium Shipping</span>
                     <span className={subtotal > 1999 ? 'text-indigo-700 text-[10px] font-black tracking-widest uppercase' : 'text-sm font-black text-slate-900'}>
                       {subtotal > 1999 ? 'COMPLIMENTARY' : '₹149'}
                     </span>
                   </div>
                   <div className="flex justify-between items-center">
                     <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">EST. Duties & Tax</span>
                     <span className="text-[10px] font-black text-slate-900 tracking-widest">INCLUDED</span>
                   </div>
                   
                   <div className="h-px bg-slate-50 my-6"></div>
                   
                   <div className="flex justify-between items-end pb-4">
                      <div className="space-y-1">
                         <p className="text-[10px] font-black text-slate-900 uppercase tracking-widest">Total Amount</p>
                         <p className="text-[8px] text-slate-400 font-bold uppercase tracking-widest">Secure Checkout Guaranteed</p>
                      </div>
                      <span className="text-5xl font-black text-slate-900 leading-none tracking-ultra-tight">₹{subtotal > 0 && subtotal < 1999 ? subtotal + 149 : subtotal}</span>
                   </div>
                </div>

                <div className="space-y-4">
                  <Link 
                    to="/checkout"
                    className={`btn-primary w-full py-5 text-xl flex items-center justify-center gap-3 shadow-xl shadow-indigo-600/20 active:scale-95 ${cart.length === 0 ? 'opacity-50 pointer-events-none' : ''}`}
                  >
                    Checkout Now <ArrowRight size={22} />
                  </Link>
                  
                  <Link to="/shop" className="btn-secondary w-full py-5 text-center flex items-center justify-center text-[10px] font-black uppercase tracking-[0.2em] rounded-2xl">
                    Back to Collection
                  </Link>
                </div>

                <div className="flex items-center justify-center gap-4 p-6 bg-slate-50 rounded-[2rem]">
                   <ShieldCheck size={24} className="text-indigo-700" />
                   <div className="text-left">
                      <p className="text-[10px] font-black text-slate-900 uppercase tracking-widest">Encrypted Checkout</p>
                      <p className="text-[8px] text-slate-400 font-bold uppercase tracking-widest">SSL Enabled Payment</p>
                   </div>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
