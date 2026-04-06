import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, X, Minus, Plus, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, subtotal } = useCart();

  return (
    <div className="min-h-screen bg-white pt-48 pb-32">
      <div className="container-wide">
        
        {/* CART_HEADER */}
        <div className="mb-24 border-b border-black/5 pb-12">
           <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.8 }}
           >
             <span className="mono font-bold text-[10px] tracking-[0.4em] text-stone-400 block mb-4 uppercase">DRP_BASKET_V1.0</span>
             <h1 className="h1 lowercase">/ Your Basket [{cart.length}]</h1>
           </motion.div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-24 items-start">
          {/* CART_CONTENT */}
          <div className="xl:col-span-8">
            <AnimatePresence mode="popLayout">
              {cart.length > 0 ? (
                <div className="space-y-12">
                  {cart.map((item) => (
                    <motion.div 
                      key={item.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="flex flex-col sm:flex-row gap-12 group pb-12 border-b border-black/5 last:border-0"
                    >
                      <div className="w-full sm:w-48 aspect-[3/4] bg-stone-100 overflow-hidden relative grayscale group-hover:grayscale-0 transition-all duration-700">
                        <img 
                          src={item.image} 
                          alt={item.name} 
                          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
                        />
                      </div>
                      
                      <div className="flex-1 flex flex-col justify-between py-2">
                        <div className="flex justify-between items-start">
                          <div className="space-y-4">
                            <span className="mono text-[9px] font-bold tracking-[0.2em] text-stone-300 block mb-2">REF_{item.id}</span>
                            <h3 className="text-3xl font-black uppercase tracking-tighter italic leading-none">{item.name}</h3>
                            <div className="flex gap-4 mono text-[10px] font-bold text-stone-400 uppercase">
                               <span>/ {item.category}</span>
                               <span>/ BLACK_CO</span>
                               <span>/ SIZE_L</span>
                            </div>
                          </div>
                          <button 
                            onClick={() => removeFromCart(item.id)}
                            className="bg-stone-50 p-3 rounded-full hover:bg-black hover:text-white transition-all transform hover:rotate-90"
                          >
                            <X size={18} />
                          </button>
                        </div>

                        <div className="flex justify-between items-end mt-12">
                          <div className="flex items-center gap-8 border border-black/5 px-6 py-3 mono font-bold text-xs bg-stone-50">
                            <button 
                              onClick={() => updateQuantity(item.id, -1)}
                              className="text-stone-300 hover:text-black transition-colors"
                            >
                              <Minus size={14} />
                            </button>
                            <span className="w-8 text-center">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.id, 1)}
                              className="text-stone-300 hover:text-black transition-colors"
                            >
                              <Plus size={14} />
                            </button>
                          </div>
                          <span className="mono text-2xl font-bold tracking-tighter">${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                      </div>
                    </motion.div>
                  ))}

                  {/* PROMO_MODULE_SUBHIT */}
                  <div className="pt-8 flex flex-col sm:flex-row items-center gap-6">
                    <input 
                      type="text" 
                      placeholder="ENTER_PROMO_CODE" 
                      className="w-full sm:w-80 bg-stone-50 border border-black/5 px-8 py-5 mono text-[10px] font-bold focus:outline-none focus:border-stone-400 uppercase"
                    />
                    <button className="w-full sm:w-auto mono font-bold text-[10px] tracking-widest border-b-2 border-black pb-2 hover:opacity-50">
                      APPLY_UNIT
                    </button>
                  </div>
                </div>
              ) : (
                <div className="py-48 flex flex-col items-center bg-stone-50 border border-black/5">
                   <ShoppingBag size={32} className="text-stone-200 mb-8" />
                   <h2 className="text-xl font-black tracking-tight uppercase text-stone-400 mb-4 italic">BASKET_EMPTY</h2>
                   <p className="mono text-[10px] font-bold uppercase tracking-[0.3em] text-stone-300">SEARCHING_FOR_ASSETS</p>
                   <Link to="/shop" className="mt-12 mono text-[10px] font-black tracking-[0.4em] uppercase border-b border-black pb-2">
                     CONTINUE_SHOPPING
                   </Link>
                </div>
              )}
            </AnimatePresence>
          </div>

          {/* SUMMARY_SIDEBAR */}
          <div className="xl:col-span-4">
            <div className="bg-stone-50 border border-black/5 p-12 space-y-16 lg:sticky lg:top-48">
                <div>
                   <span className="mono text-[10px] font-bold tracking-[0.3em] text-stone-300 block mb-6 uppercase">SYSTEM_TOTALS</span>
                   <h2 className="h2 italic leading-none">ORDER_LOG</h2>
                </div>
                
                <div className="space-y-8">
                  <div className="flex justify-between items-center mono text-[10px] font-bold tracking-[0.1em] uppercase text-stone-500">
                    <span>SUBTOTAL</span>
                    <span className="text-black">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center mono text-[10px] font-bold tracking-[0.1em] uppercase text-stone-500">
                    <span>SHIPPING // LOG</span>
                    <span className="text-black italic">FREE_FLOW</span>
                  </div>
                  <div className="flex justify-between items-center mono text-[10px] font-bold tracking-[0.1em] uppercase text-stone-500">
                    <span>EST_TAX</span>
                    <span className="text-black">INC_</span>
                  </div>
                  
                  <div className="h-[1px] bg-black/5"></div>
                  
                  <div className="flex justify-between items-end">
                    <span className="mono text-[11px] font-bold text-stone-400 uppercase pb-1">TOTAL_AMOUNT</span>
                    <span className="text-5xl font-black tracking-tighter leading-none italic">${subtotal.toFixed(2)}</span>
                  </div>
                </div>

                <div className="space-y-8">
                  <Link 
                    to="/checkout"
                    className="w-full bg-black text-white py-6 mono font-bold text-[11px] tracking-widest text-center block hover:bg-stone-900 transition-colors"
                  >
                    SECURE_CHECKOUT
                  </Link>
                  <p className="mono text-[9px] text-stone-400 font-bold flex items-center justify-center gap-3 uppercase">
                    <Shield size={14} className="text-stone-300" />
                    SYSTEM_AUTHENTICATED_TRANSACTION
                  </p>
                </div>

                <div className="pt-12 border-t border-black/5 grayscale opacity-30 flex justify-between gap-4 mono text-[10px] font-black italic">
                   <span>VISA</span>
                   <span>MC</span>
                   <span>AMEX</span>
                   <span>APPLE_PAY</span>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
