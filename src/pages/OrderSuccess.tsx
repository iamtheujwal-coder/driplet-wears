import { motion } from 'framer-motion';
import { useSearchParams, Link } from 'react-router-dom';
import { CheckCircle2, Truck, Package, Copy, ShoppingBag, Calendar, Sparkles } from 'lucide-react';
import { useState } from 'react';

const OrderSuccess = () => {
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get('id') || 'DRP-77291';
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(orderId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-white pt-48 pb-32 overflow-hidden relative">
      {/* BACKGROUND DECORATIVE ELEMENT */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.02, scale: 1 }}
        transition={{ duration: 3 }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[45vw] font-black text-slate-900 select-none pointer-events-none uppercase -z-0 tracking-tighter"
      >
        ADOREO
      </motion.div>

      <div className="container max-w-3xl relative z-10 px-6 mx-auto">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
           className="bg-white p-12 sm:p-20 space-y-16 shadow-premium rounded-[4rem] border border-slate-50 text-center"
        >
          {/* SUCCESS INDICATOR */}
          <div className="flex flex-col items-center space-y-10">
            <div className="relative">
               <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1.5, opacity: 0 }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="absolute inset-0 bg- param($m) $m.Value -replace 'blue-', 'indigo-'  rounded-full"
               />
               <div className="w-28 h-28 bg-indigo-700 text-white rounded-full flex items-center justify-center shadow-xl shadow-indigo-600/20 relative z-10">
                   <CheckCircle2 size={56} strokeWidth={2} />
               </div>
            </div>
            <div className="space-y-6">
                <span className="text-[10px] font-black tracking-[0.5em] text-indigo-700 uppercase">Order Confirmed / Payment Success</span>
                <h1 className="h1 tracking-ultra-tight">A New Curation Begins.</h1>
                <p className="text-xl text-slate-500 font-medium max-w-md mx-auto">
                    Your selection has been received. Our artisans are now preparing your pieces for their journey.
                </p>
            </div>
          </div>

          {/* ORDER IDENTIFIER */}
          <div className="bg-slate-50 p-10 space-y-8 rounded-[3rem] border border-slate-100">
             <div className="space-y-4">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Order Identifier</p>
                <div className="flex items-center justify-center gap-6 py-6 bg-white rounded-3xl border border-slate-50 shadow-sm px-10 group">
                    <span className="text-3xl font-black tracking-ultra-tight text-slate-900">{orderId}</span>
                    <button 
                        onClick={copyToClipboard}
                        className="w-14 h-14 bg-slate-50 text-slate-400 hover:text-indigo-700 hover:bg- param($m) $m.Value -replace 'blue-', 'indigo-'  transition-all rounded-2xl flex items-center justify-center active:scale-90"
                        title="Copy Order ID"
                    >
                        {copied ? <CheckCircle2 size={24} className="text-indigo-700" /> : <Copy size={24} />}
                    </button>
                </div>
             </div>
             <div className="flex items-center justify-center gap-3">
                <Sparkles size={16} className="text-indigo-700" />
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em]">A receipt has been dispatched to your email.</p>
             </div>
          </div>

          {/* ACTION BUTTONS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
             <Link to={`/tracking?id=${orderId}`} className="btn-primary py-5 px-10 text-lg shadow-xl shadow-indigo-600/10 flex items-center justify-center rounded-2xl">
                Track Shipment
                <Truck size={22} className="ml-2" />
             </Link>
             <Link to="/shop" className="btn-secondary py-5 px-10 text-lg flex items-center justify-center rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] border-slate-200">
                Continue Curating
                <ShoppingBag size={22} className="ml-2" />
             </Link>
          </div>

          {/* LOGISTICS INSIGHTS */}
          <div className="pt-16 border-t border-slate-50 grid grid-cols-1 sm:grid-cols-3 gap-10">
             <div className="flex flex-col items-center gap-4">
                <div className="w-14 h-14 bg-slate-50 text-slate-400 rounded-2xl flex items-center justify-center border border-slate-100 mb-2">
                    <Calendar size={24} />
                </div>
                <div className="text-center">
                   <p className="text-[10px] font-black text-slate-900 uppercase tracking-widest mb-2 leading-none">Estimate</p>
                   <p className="text-[12px] text-indigo-700 font-black tracking-widest uppercase">3-5 BUSINESS DAYS</p>
                </div>
             </div>
             
             <div className="flex flex-col items-center gap-4">
                <div className="w-14 h-14 bg-slate-50 text-slate-400 rounded-2xl flex items-center justify-center border border-slate-100 mb-2">
                    <Package size={24} />
                </div>
                <div className="text-center">
                   <p className="text-[10px] font-black text-slate-900 uppercase tracking-widest mb-2 leading-none">Current Status</p>
                   <p className="text-[12px] text-indigo-700 font-black tracking-widest uppercase">QUALITY QUEUE</p>
                </div>
             </div>

             <div className="flex flex-col items-center gap-4">
                <div className="w-14 h-14 bg-slate-50 text-slate-400 rounded-2xl flex items-center justify-center border border-slate-100 mb-2">
                    <Truck size={24} />
                </div>
                <div className="text-center">
                   <p className="text-[10px] font-black text-slate-900 uppercase tracking-widest mb-2 leading-none">Courier</p>
                   <p className="text-[12px] text-indigo-700 font-black tracking-widest uppercase">PREMIUM EXPRESS</p>
                </div>
             </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default OrderSuccess;
