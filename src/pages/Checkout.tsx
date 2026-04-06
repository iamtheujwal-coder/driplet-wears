import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useOrders } from '../context/OrderContext';
import type { ShippingDetails } from '../context/OrderContext';
import { Truck, CreditCard, ChevronRight, Lock, ArrowLeft, CheckCircle2 } from 'lucide-react';

const Checkout = () => {
  const navigate = useNavigate();
  const { cart, subtotal, clearCart } = useCart();
  const { placeOrder } = useOrders();
  const [step, setStep] = useState(1);
  const [isAuthorizing, setIsAuthorizing] = useState(false);
  
  const [shipping, setShipping] = useState<ShippingDetails>({
    fullName: '',
    email: '',
    address: '',
    city: '',
    zip: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setShipping(prev => ({ ...prev, [name]: value }));
  };

  const handleNextStep = () => {
    if (step < 3) setStep(step + 1);
  };

  const handlePrevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleCompleteOrder = () => {
    setIsAuthorizing(true);
    // Simulate high-security authentication latency
    setTimeout(() => {
      const orderId = placeOrder(cart, subtotal, shipping);
      clearCart();
      navigate(`/order-success?id=${orderId}`);
    }, 2500);
  };

  if (cart.length === 0 && step !== 3) {
    navigate('/shop');
    return null;
  }

  const steps = [
    { title: 'LOGISTICS', icon: <Truck size={14} /> },
    { title: 'AUTH', icon: <CreditCard size={14} /> },
    { title: 'VERIFY', icon: <CheckCircle2 size={14} /> }
  ];

  return (
    <div className="min-h-screen bg-white pt-48 pb-32">
      <div className="container-wide">
        {/* CHECKOUT_HEADER */}
        <div className="mb-24 flex flex-col md:flex-row justify-between items-end border-b border-black/5 pb-12 gap-8">
           <motion.div
             initial={{ opacity: 0, x: -30 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ duration: 0.8 }}
           >
             <button 
                onClick={() => navigate('/cart')}
                className="flex items-center gap-3 mono font-bold text-[10px] tracking-[0.4em] text-stone-300 hover:text-black transition-all uppercase mb-6"
              >
                <ArrowLeft size={14} /> ABORT_PROTOCOL
              </button>
             <h1 className="h1 lowercase">/ Checkout_Protocol</h1>
           </motion.div>
           
           {/* STEP_TRACKER */}
           <div className="flex items-center gap-12 mono text-[10px] font-bold tracking-widest bg-stone-50 px-8 py-4 border border-black/5">
              {steps.map((s, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className={`w-6 h-6 flex items-center justify-center transition-all duration-500 ${step >= i + 1 ? 'text-black font-black' : 'text-stone-300'}`}>
                     {step > i + 1 ? '0' + (i+1) : s.icon}
                  </div>
                  <span className={`${step === i + 1 ? 'text-black' : 'text-stone-300'} hidden sm:block`}>
                    {s.title}
                  </span>
                  {i < steps.length - 1 && <div className="w-8 h-[1px] bg-stone-200 hidden sm:block mx-2"></div>}
                </div>
              ))}
           </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-24">
          {/* FORM_SECTION */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-16"
                >
                  <div className="space-y-10">
                    <span className="mono text-[10px] font-bold tracking-[0.3em] text-stone-400 uppercase block">01_DELIVERY_COORD</span>
                    <div className="grid grid-cols-1 gap-12">
                      <div className="border-b border-black/5 py-4 focus-within:border-black transition-colors">
                         <label className="mono text-[9px] font-bold tracking-widest text-stone-300 uppercase block mb-2">FULL_IDENTITY</label>
                         <input 
                            name="fullName" value={shipping.fullName} onChange={handleInputChange}
                            type="text" placeholder="GUEST_USER_00"
                            className="w-full bg-transparent text-sm font-bold uppercase tracking-widest focus:outline-none"
                         />
                      </div>
                      <div className="border-b border-black/5 py-4 focus-within:border-black transition-colors">
                         <label className="mono text-[9px] font-bold tracking-widest text-stone-300 uppercase block mb-2">UPLINK_EMAIL</label>
                         <input 
                            name="email" value={shipping.email} onChange={handleInputChange}
                            type="email" placeholder="IDENTITY@DRIPLET.COM"
                            className="w-full bg-transparent text-sm font-bold uppercase tracking-widest focus:outline-none"
                         />
                      </div>
                      <div className="border-b border-black/5 py-4 focus-within:border-black transition-colors">
                         <label className="mono text-[9px] font-bold tracking-widest text-stone-300 uppercase block mb-2">SECTOR_ADDRESS</label>
                         <input 
                            name="address" value={shipping.address} onChange={handleInputChange}
                            type="text" placeholder="STREET_INFO_UNIT"
                            className="w-full bg-transparent text-sm font-bold uppercase tracking-widest focus:outline-none"
                         />
                      </div>
                      <div className="grid grid-cols-2 gap-12">
                        <div className="border-b border-black/5 py-4 focus-within:border-black transition-colors">
                           <label className="mono text-[9px] font-bold tracking-widest text-stone-300 uppercase block mb-2">URBAN_HUB</label>
                           <input 
                              name="city" value={shipping.city} onChange={handleInputChange}
                              type="text" placeholder="CITY_CODE"
                              className="w-full bg-transparent text-sm font-bold uppercase tracking-widest focus:outline-none"
                           />
                        </div>
                        <div className="border-b border-black/5 py-4 focus-within:border-black transition-colors">
                           <label className="mono text-[9px] font-bold tracking-widest text-stone-300 uppercase block mb-2">POSTAL_LOG</label>
                           <input 
                              name="zip" value={shipping.zip} onChange={handleInputChange}
                              type="text" placeholder="XXXXXX"
                              className="w-full bg-transparent text-sm font-bold uppercase tracking-widest focus:outline-none"
                           />
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <button onClick={handleNextStep} className="w-full bg-black text-white py-6 mono font-bold text-[11px] tracking-widest group flex items-center justify-center gap-4 hover:bg-stone-900 transition-colors">
                    PROCEED_TO_AUTH <ChevronRight size={18} className="group-hover:translate-x-2 transition-transform" />
                  </button>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-16"
                >
                  <div className="space-y-10">
                    <span className="mono text-[10px] font-bold tracking-[0.3em] text-stone-400 uppercase block">02_AUTH_PAYMENT</span>
                    <div className="bg-stone-50 border border-black/5 p-16 flex flex-col items-center text-center">
                        <div className="p-8 rounded-full border border-black/5 bg-white mb-10">
                           <Lock size={32} />
                        </div>
                        <h3 className="text-xl font-black italic tracking-tighter uppercase mb-6 leading-none">SECURE_HANDSHAKE_PENDING</h3>
                        <p className="mono text-[10px] font-bold text-stone-400 tracking-widest uppercase max-w-sm mx-auto leading-loose">
                           SYSTEM_READY_FOR_GUEST_BYPASS. <br /> CARD_DETAILS_PROCESSED_VIA_ENCRYPTED_TUNNEL.
                        </p>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <button onClick={handlePrevStep} className="flex-1 bg-stone-100 py-6 mono font-bold text-[11px] tracking-widest hover:bg-stone-200 transition-colors">BACK</button>
                    <button onClick={handleNextStep} className="flex-[2] bg-black text-white py-6 mono font-bold text-[11px] tracking-widest hover:bg-stone-900 transition-colors uppercase">INITIALIZE_HANDSHAKE</button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-16"
                >
                  <div className="space-y-12">
                    <span className="mono text-[10px] font-bold tracking-[0.3em] text-stone-400 uppercase block">03_VERIFY_ORDER</span>
                    
                    <div className="grid grid-cols-1 gap-12">
                        <div className="bg-stone-50 p-10 border border-black/5">
                            <span className="mono text-[9px] font-bold tracking-[0.4em] text-stone-300 uppercase block mb-6">SHIPPING_MANIFEST</span>
                            <div className="space-y-2">
                               <p className="text-sm font-black uppercase tracking-widest leading-none">{shipping.fullName}</p>
                               <p className="mono text-[11px] font-bold uppercase tracking-widest text-stone-400">{shipping.address}, {shipping.city} {shipping.zip}</p>
                            </div>
                        </div>
                        
                        <div className="border border-black/5 p-10">
                            <span className="mono text-[9px] font-bold tracking-[0.4em] text-stone-300 uppercase block mb-8">ASSET_VERIFICATION</span>
                            <div className="space-y-8">
                                {cart.map(item => (
                                    <div key={item.id} className="flex justify-between items-center group">
                                        <div className="flex items-center gap-6">
                                            <div className="w-12 aspect-[3/4] bg-stone-100 overflow-hidden grayscale">
                                                <img src={item.image} className="w-full h-full object-cover" />
                                            </div>
                                            <div className="space-y-1">
                                                <h4 className="mono text-[11px] font-bold uppercase tracking-widest">{item.name}</h4>
                                                <p className="mono text-[9px] font-bold text-stone-300 uppercase">QTY: {item.quantity}</p>
                                            </div>
                                        </div>
                                        <span className="mono text-[12px] font-bold">${(item.price * item.quantity).toFixed(2)}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <button onClick={handlePrevStep} className="flex-1 bg-stone-100 py-6 mono font-bold text-[11px] tracking-widest hover:bg-stone-200 transition-colors uppercase">REEDIT</button>
                    <button 
                        onClick={handleCompleteOrder} 
                        disabled={isAuthorizing}
                        className="flex-[2] bg-black text-white py-6 mono font-bold text-[11px] tracking-widest hover:bg-stone-900 transition-colors disabled:opacity-50 disabled:cursor-wait"
                    >
                        {isAuthorizing ? 'SYNCHRONIZING...' : 'FINALIZE_ACQUISITION_V1'}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* SUMMARY_SIDEBAR */}
          <div className="lg:col-span-5">
            <div className="bg-white border border-black/5 p-12 space-y-12 lg:sticky lg:top-48">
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
                        <span>LOGISTICS_EST</span>
                        <span className="text-black italic">FREE_FLOW</span>
                    </div>
                    <div className="h-[1px] bg-black/5"></div>
                    <div className="flex justify-between items-end">
                        <span className="mono text-[11px] font-bold text-stone-400 uppercase pb-1">GRAND_TOTAL</span>
                        <span className="text-5xl font-black tracking-tighter leading-none italic">${subtotal.toFixed(2)}</span>
                    </div>
                </div>

                <div className="pt-12 border-t border-black/5">
                   <p className="mono text-[9px] font-bold text-stone-300 tracking-widest uppercase leading-loose text-center">
                      SECURE_ORDER_PROTOCOL_ACTIVATED. <br /> ALL_TRANSACTIONS_ENCRYPTED_VSH_IV.
                   </p>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
