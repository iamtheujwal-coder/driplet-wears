import { motion } from 'framer-motion';
import { useSearchParams, Link } from 'react-router-dom';
import { CheckCircle, Truck, Package, Copy } from 'lucide-react';
import { useState } from 'react';

const OrderSuccess = () => {
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get('id') || 'DRP-XXXXX';
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(orderId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[var(--noir-bg)] pt-32 pb-24 overflow-hidden relative">
      {/* Background Decorative Element */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.05, scale: 1 }}
        transition={{ duration: 2 }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[30vw] font-black text-white italic tracking-tighter select-none pointer-events-none"
      >
        SUCCESS
      </motion.div>

      <div className="container max-w-2xl relative z-10 text-center">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
           className="glass-card p-16 space-y-12 border-[var(--noir-primary)] border-t-4"
        >
          <div className="flex flex-col items-center space-y-8">
            <div className="w-24 h-24 rounded-full bg-[var(--noir-primary)]/10 flex items-center justify-center text-[var(--noir-primary)] border border-[var(--noir-primary)] shadow-[0_0_30px_rgba(var(--noir-primary-rgb),0.2)]">
                <CheckCircle size={48} className="animate-pulse" />
            </div>
            <div className="space-y-4">
                <h1 className="text-4xl font-black uppercase tracking-tighter italic text-white">TRANSACTION_COMPLETE.</h1>
                <p className="text-[10px] font-black tracking-[0.4em] text-zinc-500 uppercase italic">YOUR_ASSET_ACQUISITION_HAS_BEEN_AUTHORIZED.</p>
            </div>
          </div>

          <div className="bg-zinc-950/50 border border-zinc-900 rounded-sm p-10 space-y-8">
             <div className="space-y-4">
                <span className="text-[9px] font-black tracking-[0.5em] text-zinc-600 uppercase">UNIQUE_ORDER_IDENTIFIER</span>
                <div className="flex items-center justify-center gap-6">
                    <span className="text-3xl font-black tracking-tighter text-[var(--noir-primary)] italic underline underline-offset-8 decoration-zinc-800">{orderId}</span>
                    <button 
                        onClick={copyToClipboard}
                        className="p-3 bg-zinc-900 rounded-sm hover:bg-zinc-800 transition-all text-zinc-400 hover:text-white"
                        title="COPY_ID"
                    >
                        {copied ? <CheckCircle size={18} className="text-[var(--noir-primary)]" /> : <Copy size={18} />}
                    </button>
                </div>
                <p className="text-[8px] font-bold text-zinc-700 tracking-widest uppercase italic mt-4">STORE_THIS_ID_FOR_LOGISTICS_TRACKING</p>
             </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-8">
             <Link to={`/tracking?id=${orderId}`} className="btn-primary group flex items-center justify-center gap-4 py-8">
                TRACK_LOGISTICS <Truck size={18} className="group-hover:translate-x-2 transition-transform" />
             </Link>
             <Link to="/shop" className="btn-secondary group flex items-center justify-center gap-4 py-8">
                RETURN_TO_STORE <Package size={18} className="group-hover:scale-110 transition-transform" />
             </Link>
          </div>

          <div className="pt-8 border-t border-zinc-900 flex justify-between items-center text-[8px] font-black tracking-[0.2em] text-zinc-700 uppercase italic">
             <span>SYSTEM: LIVE</span>
             <span>EST_DELIVERY: 3_5_DAYS</span>
             <span>NODE: URBAN_HUB</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default OrderSuccess;
