import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Send, Globe, ArrowRight } from 'lucide-react';
import { useState } from 'react';

const Contact = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const locations = [
    { city: "LONDON", region: "EU_WEST_NODE", address: "UNIT_9, SHOREDITCH_GRID" },
    { city: "NEO_TOKYO", region: "JP_EAST_NODE", address: "LEVEL_42, SHIBUYA_BLOCK" },
    { city: "NEW_YORK", region: "US_EAST_NODE", address: "STREET_101, NEON_DISTRICT" }
  ];

  return (
    <div className="min-h-screen bg-[var(--noir-bg)] pt-32 pb-24">
      <div className="container">
        {/* Header - Industrial Protocol */}
        <div className="relative mb-24 overflow-hidden py-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <span className="text-[var(--noir-secondary)] font-bold tracking-[0.5em] text-[10px] mb-6 block uppercase flex items-center gap-3">
               <div className="w-1.5 h-1.5 bg-[var(--noir-secondary)] animate-pulse"></div> UPLINK_INITIATED // COMMS_ESTABLISHED
            </span>
            <h1 className="text-7xl md:text-9xl font-black tracking-tighter uppercase leading-none italic text-transparent stroke-noir">
               TRANSMISSION: <span className="text-[var(--noir-on-surface)] not-italic underline decoration-[var(--noir-primary)] decoration-4 underline-offset-8">INPUT.</span>
            </h1>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
          {/* Contact Details & Locations */}
          <div className="space-y-24">
            <div className="space-y-12">
               <div className="flex items-center gap-4">
                  <Globe size={18} className="text-[var(--noir-primary)]" />
                  <span className="text-[9px] font-black tracking-[0.5em] text-zinc-500 uppercase">LOCATION_NODES</span>
               </div>
               
               <div className="grid gap-12">
                  {locations.map((loc, i) => (
                    <motion.div 
                      key={loc.city}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="group flex flex-col gap-2 border-l-2 border-zinc-900 pl-8 hover:border-[var(--noir-primary)] transition-all duration-500"
                    >
                        <span className="text-[8px] font-black text-zinc-600 tracking-[0.4em] uppercase">{loc.region}</span>
                        <h3 className="text-2xl font-black uppercase tracking-tighter italic group-hover:text-white transition-colors">{loc.city}</h3>
                        <p className="text-[9px] font-bold text-zinc-500 tracking-widest uppercase italic">{loc.address}</p>
                    </motion.div>
                  ))}
               </div>
            </div>

            <div className="space-y-12">
               <div className="flex items-center gap-4">
                  <Mail size={18} className="text-[var(--noir-secondary)]" />
                  <span className="text-[9px] font-black tracking-[0.5em] text-zinc-500 uppercase">DIRECT_CHANNELS</span>
               </div>
               
               <div className="grid gap-8">
                  <div className="glass-card p-6 flex items-center justify-between group cursor-pointer hover:bg-white/2 transition-all">
                     <div className="space-y-2">
                        <span className="text-[8px] font-black text-zinc-600 tracking-[0.4em] uppercase">EMAIL_UPLINK</span>
                        <div className="text-sm font-black tracking-widest text-white italic group-hover:text-[var(--noir-primary)] transition-colors uppercase">SYSTEM@DRIPLET.COM</div>
                     </div>
                     <ArrowRight size={16} className="text-zinc-800 group-hover:text-[var(--noir-primary)] group-hover:translate-x-2 transition-all" />
                  </div>
                  <div className="glass-card p-6 flex items-center justify-between group cursor-pointer hover:bg-white/2 transition-all">
                     <div className="space-y-2">
                        <span className="text-[8px] font-black text-zinc-600 tracking-[0.4em] uppercase">VOICE_TERMINAL</span>
                        <div className="text-sm font-black tracking-widest text-white italic group-hover:text-[var(--noir-secondary)] transition-colors uppercase">+1 800 DRIP FLOW</div>
                     </div>
                     <ArrowRight size={16} className="text-zinc-800 group-hover:text-[var(--noir-secondary)] group-hover:translate-x-2 transition-all" />
                  </div>
               </div>
            </div>
            
            <div className="pt-12 border-t border-zinc-900">
               <span className="text-[9px] font-black text-zinc-600 tracking-[0.5em] uppercase mb-8 block font-black">SYNDICATE_HANDLES</span>
               <div className="flex flex-wrap gap-10">
                  {['INSTAGRAM', 'TWITTER', 'TIKTOK', 'DISCORD'].map(p => (
                    <a key={p} href="#" className="text-[9px] font-black tracking-[0.3em] text-zinc-400 hover:text-[var(--noir-primary)] transition-all italic underline decoration-zinc-800 underline-offset-4 hover:decoration-[var(--noir-primary)]">{p}</a>
                  ))}
               </div>
            </div>
          </div>

          {/* Contact Form - Industrial Data Entry */}
          <div className="glass-card p-12 md:p-24 relative overflow-hidden group">
            <AnimatePresence mode="wait">
              {isSubmitted ? (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="h-full flex flex-col items-center justify-center text-center py-20"
                >
                  <div className="w-24 h-24 bg-[var(--noir-primary)] text-black rounded-full flex items-center justify-center mb-10 shadow-2xl shadow-[var(--noir-primary)]/20">
                    <Send size={40} className="animate-pulse" />
                  </div>
                  <h3 className="text-5xl font-black uppercase tracking-tighter mb-6 italic leading-none">Flow Established.</h3>
                  <p className="text-[10px] text-zinc-500 font-bold tracking-[0.3em] uppercase max-w-xs leading-loose italic">
                    YOUR_TRANSMISSION_HAS_BEEN_SUCCESSFULLY_INTERCEPTED. DATA_PROCESSING_IN_PROGRESS. EXPECT_RESPONSE_WITHIN_24_LOG_CYCLES.
                  </p>
                </motion.div>
              ) : (
                <motion.form 
                  key="form"
                  onSubmit={handleSubmit}
                  className="space-y-12"
                >
                  <div className="space-y-4">
                    <label className="text-[9px] font-black tracking-[0.5em] uppercase text-zinc-500 flex items-center gap-3">
                        <div className="w-1 h-1 bg-zinc-700"></div> IDENTITY_TAG
                    </label>
                    <input 
                      required
                      type="text" 
                      className="w-full bg-[var(--noir-bg)] border border-zinc-900 py-6 px-8 text-[11px] font-black tracking-[0.3em] uppercase text-white focus:outline-none focus:border-[var(--noir-primary)] transition-all rounded-sm placeholder:text-zinc-800"
                      placeholder="ENTER_OPERATOR_NAME"
                    />
                  </div>
                  <div className="space-y-4">
                    <label className="text-[9px] font-black tracking-[0.5em] uppercase text-zinc-500 flex items-center gap-3">
                        <div className="w-1 h-1 bg-zinc-700"></div> COMMS_CHANNEL
                    </label>
                    <input 
                      required
                      type="email" 
                      className="w-full bg-[var(--noir-bg)] border border-zinc-900 py-6 px-8 text-[11px] font-black tracking-[0.3em] uppercase text-white focus:outline-none focus:border-[var(--noir-secondary)] transition-all rounded-sm placeholder:text-zinc-800"
                      placeholder="ENTER_ENCRYPTED_EMAIL"
                    />
                  </div>
                  <div className="space-y-4">
                    <label className="text-[9px] font-black tracking-[0.5em] uppercase text-zinc-500 flex items-center gap-3">
                        <div className="w-1 h-1 bg-zinc-700"></div> DATA_PAYLOAD
                    </label>
                    <textarea 
                      required
                      rows={6}
                      className="w-full bg-[var(--noir-bg)] border border-zinc-900 py-6 px-8 text-[11px] font-black tracking-[0.3em] uppercase text-white focus:outline-none focus:border-[var(--noir-primary)] transition-all rounded-sm placeholder:text-zinc-800 resize-none"
                      placeholder="MESSAGE_CONTENT_ENCRYPTION_START..."
                    ></textarea>
                  </div>
                  <div className="pt-8 relative">
                     <button type="submit" className="btn-primary w-full justify-center group overflow-hidden relative py-6">
                        <span className="relative z-10 group-hover:scale-110 transition-transform block">ESTABLISH_UPLINK</span>
                        <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                     </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
            
            {/* Ambient Background Text */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15vw] font-black text-white/1 uppercase italic tracking-tighter -z-0 select-none group-hover:text-white/2 transition-all">COMMS</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
