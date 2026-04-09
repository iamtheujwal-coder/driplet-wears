import { motion } from 'framer-motion';
import { ShieldCheck, Sparkles, Globe, ArrowRight, Target, Heart, LayoutGrid } from 'lucide-react';
import { Link } from 'react-router-dom';

const About = () => {
  const pillars = [
    { 
      title: "Quality First", 
      icon: <ShieldCheck size={24} />, 
      desc: "Every piece is crafted with premium fabrics and reinforced stitching to handle the pace of urban life." 
    },
    { 
      title: "Modern Design", 
      icon: <Sparkles size={24} />, 
      desc: "Minimalist silhouettes designed for versatile styling, blending tactical utility with everyday comfort." 
    },
    { 
      title: "Ethical Sourcing", 
      icon: <Globe size={24} />, 
      desc: "We partner with ethical manufacturers to ensure our products are made responsibly and sustainably." 
    }
  ];

  return (
    <div className="min-h-screen bg-white pt-32 pb-32">
      <div className="container px-6">
        
        {/* Header Section */}
        <div className="relative mb-24 border-b border-slate-100 pb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <div className="flex items-center gap-4 mb-6">
               <span className="text-[10px] font-black tracking-[0.4em] text-indigo-700 uppercase">Established 2026 // Mumbai</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-slate-900 leading-[0.9]">
               Our Story: <br /><span className="text-indigo-700 italic">Redefining Essentials.</span>
            </h1>
          </motion.div>
        </div>

        {/* Brand Mission Section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center mb-48">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="lg:col-span-6 relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl shadow-slate-200"
          >
            <img 
               src="https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=2574&auto=format&fit=crop" 
               alt="Brand Vision" 
               className="w-full h-full object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 space-y-12"
          >
            <div className="space-y-6">
                <h2 className="text-4xl md:text-5xl font-black tracking-tight text-slate-900 leading-tight">
                   Bringing high-end quality to everyday <span className="text-slate-400">wardrobe staples.</span>
                </h2>
                <p className="text-lg text-slate-500 font-medium leading-relaxed max-w-xl">
                  Driplet was born out of a desire for simplicity and quality. We believe that what you wear should be a reflection of your lifestyle—efficient, expressive, and enduring.
                </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               <div className="p-8 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col gap-4">
                  <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-slate-100 flex items-center justify-center text-indigo-700">
                     <Target size={24} />
                  </div>
                  <p className="text-sm font-bold text-slate-900 uppercase tracking-widest">Our Focus</p>
                  <p className="text-sm font-medium text-slate-500">Exceptional fits and fabrics that stand the test of time.</p>
               </div>
               
               <div className="p-8 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col gap-4">
                  <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-slate-100 flex items-center justify-center text-indigo-700">
                     <Heart size={24} />
                  </div>
                  <p className="text-sm font-bold text-slate-900 uppercase tracking-widest">Our Values</p>
                  <p className="text-sm font-medium text-slate-500">Transparency, sustainability, and customer-first design.</p>
               </div>
            </div>
            
            <div className="pt-4">
                <Link to="/shop" className="inline-flex items-center gap-4 bg-slate-900 text-white px-10 py-5 rounded-2xl font-black text-sm tracking-widest uppercase hover:bg-indigo-700 transition-all shadow-xl shadow-slate-200">
                    Explore the Collection <ArrowRight size={20} />
                </Link>
            </div>
          </motion.div>
        </section>

        {/* Pillars Grid */}
        <section className="mb-48">
            <div className="text-center mb-24">
                <span className="text-indigo-700 font-black tracking-[0.4em] text-[10px] mb-4 block uppercase">Our Foundation</span>
                <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-slate-900">Built to Last.</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {pillars.map((pillar, i) => (
                <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="p-12 bg-white border border-slate-100 rounded-3xl group hover:border- param($m) $m.Value -replace 'blue-', 'indigo-'  hover:shadow-2xl hover:shadow- param($m) $m.Value -replace 'blue-', 'indigo-'  transition-all duration-500"
                >
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center bg-slate-50 text-slate-900 group-hover:bg-indigo-700 group-hover:text-white transition-all duration-500 mb-8">
                    {pillar.icon}
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-2xl font-black tracking-tight text-slate-900">{pillar.title}</h3>
                    <p className="text-slate-500 font-medium leading-relaxed">{pillar.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
        </section>

        {/* Action Section */}
        <motion.section 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative bg-slate-900 rounded-[3rem] text-white p-16 md:p-32 text-center overflow-hidden group shadow-2xl shadow-slate-300"
        >
          <div className="absolute inset-0 opacity-20">
             <img src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=2574&auto=format&fit=crop" className="w-full h-full object-cover" />
          </div>
          
          <div className="relative z-10 space-y-12">
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter leading-none">Join the <span className="text-indigo-600 italic">Driplet Community.</span></h2>
            <p className="text-lg font-medium text-slate-400 max-w-xl mx-auto leading-relaxed">
              Be the first to hear about new drops, seasonal sales, and exclusive collaborations.
            </p>
            
            <div className="flex flex-col md:flex-row items-center justify-center gap-4 max-w-2xl mx-auto">
                <input 
                    type="email" 
                    placeholder="Enter your email" 
                    className="w-full bg-slate-800 border border-slate-700 px-8 py-5 rounded-2xl text-sm font-bold tracking-widest text-white focus:outline-none focus:ring-4 focus:ring-indigo-600/20 transition-all placeholder:text-slate-600"
                />
                <button className="w-full md:w-auto bg-white text-slate-900 px-10 py-5 rounded-2xl font-black text-sm tracking-widest uppercase hover:bg-indigo-700 hover:text-white transition-all shadow-lg flex items-center justify-center gap-3 shrink-0">
                    Subscribe <ArrowRight size={18} />
                </button>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default About;
