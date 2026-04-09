import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Send, Globe, ArrowRight, MessageSquare, Phone, MapPin, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';

const Contact = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const locations = [
    { city: "Mumbai", region: "Headquarters", address: "Unit 9, Bandra East, Mumbai 400051" },
    { city: "Delhi", region: "Flagship Store", address: "Level 2, Connaught Place, New Delhi 110001" },
    { city: "Bengaluru", region: "Design Studio", address: "Tech Park Rd, Indiranagar, Bengaluru 560038" }
  ];

  return (
    <div className="min-h-screen bg-white pt-32 pb-32">
      <div className="container px-6">
        {/* Contact Header */}
        <div className="mb-24 border-b border-slate-100 pb-16">
           <motion.div
             initial={{ opacity: 0, y: 30 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.8 }}
             className="max-w-2xl"
           >
             <div className="flex items-center gap-4 mb-6">
                <span className="text-[10px] font-black tracking-[0.4em] text-indigo-700 uppercase">Contact Us</span>
             </div>
             <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-slate-900 leading-[0.9]">
               Get in <br /><span className="text-indigo-700 italic">Touch.</span>
             </h1>
             <p className="mt-8 text-lg font-medium text-slate-500 leading-relaxed">
                Have a question about an order, a product, or just want to say hi? We're here to help.
             </p>
           </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
          {/* Contact Details & Locations */}
          <div className="space-y-20">
            <div className="space-y-12">
               <div className="flex items-center gap-4">
                  <span className="text-[10px] font-black tracking-[0.4em] text-slate-400 uppercase">Our Locations</span>
               </div>
               
               <div className="grid gap-12">
                  {locations.map((loc, i) => (
                    <motion.div 
                      key={loc.city}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="group flex flex-col gap-2 p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:border- param($m) $m.Value -replace 'blue-', 'indigo-'  hover:bg- param($m) $m.Value -replace 'blue-', 'indigo-'  transition-all duration-500"
                    >
                        <span className="text-[10px] font-black text-indigo-700 tracking-widest uppercase">{loc.region}</span>
                        <h3 className="text-3xl font-black text-slate-900 tracking-tight">{loc.city}</h3>
                        <p className="text-sm font-medium text-slate-500">{loc.address}</p>
                    </motion.div>
                  ))}
               </div>
            </div>

            <div className="space-y-12">
               <div className="flex items-center gap-4">
                  <span className="text-[10px] font-black tracking-[0.4em] text-slate-400 uppercase">Direct Access</span>
               </div>
               
               <div className="grid gap-6">
                  <div className="p-8 rounded-2xl border border-slate-200 flex items-center justify-between group cursor-pointer hover:border-indigo-700 transition-all bg-white shadow-sm">
                     <div className="flex items-center gap-6">
                        <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-slate-900 group-hover:bg-indigo-700 group-hover:text-white transition-all">
                           <Mail size={20} />
                        </div>
                        <div>
                           <p className="text-[10px] font-black text-slate-400 tracking-widest uppercase mb-1">Email Support</p>
                           <p className="text-lg font-bold text-slate-900">hello@dripletwears.com</p>
                        </div>
                     </div>
                     <ArrowRight size={20} className="text-slate-300 group-hover:text-indigo-700 group-hover:translate-x-2 transition-all" />
                  </div>
                  
                  <div className="p-8 rounded-2xl border border-slate-200 flex items-center justify-between group cursor-pointer hover:border-indigo-700 transition-all bg-white shadow-sm">
                     <div className="flex items-center gap-6">
                        <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-slate-900 group-hover:bg-indigo-700 group-hover:text-white transition-all">
                           <Phone size={20} />
                        </div>
                        <div>
                           <p className="text-[10px] font-black text-slate-400 tracking-widest uppercase mb-1">Call Center</p>
                           <p className="text-lg font-bold text-slate-900">+91 (800) 123-4567</p>
                        </div>
                     </div>
                     <ArrowRight size={20} className="text-slate-300 group-hover:text-indigo-700 group-hover:translate-x-2 transition-all" />
                  </div>
               </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="p-8 md:p-16 rounded-[2.5rem] bg-slate-900 text-white relative shadow-2xl shadow-slate-300">
            <AnimatePresence mode="wait">
              {isSubmitted ? (
                <motion.div 
                   key="success"
                   initial={{ opacity: 0, scale: 0.95 }}
                   animate={{ opacity: 1, scale: 1 }}
                   exit={{ opacity: 0, scale: 0.95 }}
                   className="h-full flex flex-col items-center justify-center text-center py-20"
                >
                  <div className="w-20 h-20 bg-indigo-700 rounded-full flex items-center justify-center mb-8 shadow-xl shadow-indigo-600/20">
                    <CheckCircle2 size={32} />
                  </div>
                  <h3 className="text-4xl font-black tracking-tight mb-4">Message Sent.</h3>
                  <p className="text-lg font-medium text-slate-400 max-w-xs leading-relaxed">
                    We've received your inquiry and will be in touch shortly. Have a great day!
                  </p>
                </motion.div>
              ) : (
                <motion.form 
                  key="form"
                  onSubmit={handleSubmit}
                  className="space-y-10 relative z-10"
                >
                  <div>
                     <h2 className="text-3xl font-black tracking-tight mb-2">Send a Message</h2>
                     <p className="text-slate-400 font-medium">Responses usually arrive in under 24 hours.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <label className="text-[10px] font-black tracking-widest uppercase text-slate-500 px-2">Your Name</label>
                      <input 
                        required
                        type="text" 
                        className="w-full bg-slate-800 border border-slate-700 py-5 px-8 rounded-2xl text-sm font-bold tracking-widest text-white focus:outline-none focus:ring-4 focus:ring-indigo-600/20 transition-all placeholder:text-slate-600"
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="space-y-4">
                      <label className="text-[10px] font-black tracking-widest uppercase text-slate-500 px-2">Email Address</label>
                      <input 
                        required
                        type="email" 
                        className="w-full bg-slate-800 border border-slate-700 py-5 px-8 rounded-2xl text-sm font-bold tracking-widest text-white focus:outline-none focus:ring-4 focus:ring-indigo-600/20 transition-all placeholder:text-slate-600"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <label className="text-[10px] font-black tracking-widest uppercase text-slate-500 px-2">Your Message</label>
                    <textarea 
                      required
                      rows={6}
                      className="w-full bg-slate-800 border border-slate-700 py-5 px-8 rounded-2xl text-sm font-bold tracking-widest text-white focus:outline-none focus:ring-4 focus:ring-indigo-600/20 transition-all placeholder:text-slate-600 resize-none"
                      placeholder="Tell us what's on your mind..."
                    ></textarea>
                  </div>

                  <div className="pt-4">
                     <button type="submit" className="w-full bg-white text-slate-900 py-6 rounded-2xl font-black text-sm tracking-widest uppercase hover:bg-indigo-700 hover:text-white transition-all shadow-xl flex items-center justify-center gap-4 group">
                        Send Message <Send size={20} className="group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform" />
                     </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
            
            {/* Ambient Background Watermark */}
            <div className="absolute -bottom-10 -right-10 text-[20vw] font-black text-white select-none pointer-events-none opacity-[0.03] tracking-tighter uppercase leading-none">
               HI
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
