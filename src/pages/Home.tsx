import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Sparkles } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import productsData from '../data/products.json';

const Home = () => {
  const featuredProducts = productsData.slice(0, 4);

  return (
    <div className="bg-white">
      {/* 
        HERO SECTION - DRAMATIC & BOLD
      */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background Layer */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1539106397003-f01bc5899b39?auto=format&fit=crop&q=90" 
            alt="Premium Streetwear" 
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-slate-900/40"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 via-transparent to-white"></div>
        </div>

        <div className="container-wide relative z-10 pt-20">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
            className="max-w-[90rem]"
          >
            <div className="inline-flex items-center gap-3 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 mb-10">
               <span className="w-2 h-2 bg-indigo-600 rounded-full animate-pulse" />
               <span className="text-[10px] font-black text-white uppercase tracking-[0.3em]">New Collection Available</span>
            </div>
            
            <h1 className="h1 text-white tracking-ultra-tight text-balance mb-12 leading-[1.1]">
              Redefining <br />
              <span className="text-[var(--accent)] italic">Street</span> Elegance.
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-100 font-medium max-w-2xl mb-14 leading-relaxed opacity-90">
              Premium engineered silhouettes designed for the modern urban landscape. Craftsmanship meets Mumbai's vibrant energy.
            </p>
            
            <div className="flex flex-wrap gap-6 pt-4">
              <Link to="/shop" className="btn-primary flex items-center gap-3 scale-110">
                Explore Collection <ArrowRight size={20} />
              </Link>
              <Link to="/about" className="btn-secondary glass border-white/30 text-white hover:bg-white/10 scale-110">
                Our Story
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Floating Badges for Visual Interest */}
        <div className="absolute bottom-20 right-20 hidden lg:block">
            <motion.div 
               animate={{ y: [0, -20, 0] }}
               transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
               className="p-8 glass rounded-[2.5rem] shadow-premium max-w-[280px]"
            >
               <div className="flex items-center gap-4 mb-4">
                  <div className="w-10 h-10 bg-indigo-700 rounded-xl flex items-center justify-center text-white">
                     <Star size={20} />
                  </div>
                  <span className="text-xs font-black uppercase tracking-widest text-slate-900">Top Rated 2024</span>
               </div>
               <p className="text-sm font-semibold text-slate-500">
                  "The quality of the cotton and the fit is absolutely world-class."
               </p>
            </motion.div>
        </div>
      </section>

      {/* 
        TRUST SECTION - HIGH END MARQUEE 
      */}
      <div className="py-12 bg-slate-900 overflow-hidden relative border-y border-white/10">
         <div className="flex whitespace-nowrap gap-32 animate-fade-in">
            {[1, 2, 3].map(i => (
              <div key={i} className="flex gap-32 items-center">
                 <span className="text-2xl md:text-3xl font-black text-white uppercase tracking-tighter opacity-20">Premium Shipping</span>
                 <span className="text-2xl md:text-3xl font-black text-[var(--accent)] uppercase tracking-tighter">Hand-Crafted in Mumbai</span>
                 <span className="text-2xl md:text-3xl font-black text-white uppercase tracking-tighter opacity-20">Global Delivery</span>
                 <span className="text-2xl md:text-3xl font-black text-[var(--accent)] uppercase tracking-tighter">Sustainable Materials</span>
              </div>
            ))}
         </div>
      </div>

      {/* 
        FEATURED PRODUCTS - CLEAN GRID 
      */}
      <section className="py-32">
        <div className="container-wide">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="space-y-6">
              <span className="text-[10px] font-black tracking-[0.5em] text-indigo-700 uppercase">Season 01 / Drops</span>
              <h2 className="h2 tracking-ultra-tight">The Essentials.</h2>
            </div>
            <Link to="/shop" className="text-slate-900 font-black text-sm uppercase tracking-widest flex items-center gap-3 group border-b-2 border-slate-100 pb-2 hover:border-indigo-700 transition-all">
               View All Arrivals <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.8 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 
        BRAND HIGHLIGHT - LUXURY IMMERSIVE
      */}
      <section className="py-20 lg:py-40 bg-slate-50 relative overflow-hidden">
         <div className="container-wide grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div className="relative group cross-cursor">
               <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-premium">
                  <img 
                    src="https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&q=90" 
                    alt="Craftsmanship" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                  />
               </div>
               <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-[var(--accent-warm)] rounded-[2.5rem] p-8 flex flex-col justify-end text-slate-900 shadow-2xl">
                  <Sparkles size={32} className="mb-4" />
                  <p className="font-black text-xs uppercase tracking-widest leading-relaxed">Engineered To Perfection</p>
               </div>
            </div>
            
            <div className="space-y-10 lg:pl-12">
               <span className="text-[10px] font-black tracking-[0.5em] text-indigo-700 uppercase">Our Philosophy</span>
               <h2 className="h2 tracking-ultra-tight">Designed <br />for movement.</h2>
               <p className="text-xl text-slate-500 font-medium leading-[1.8]">
                 At Driplet, we believe that streetwear should be as functional as it is aesthetic. Our garments are developed using premium sustainable fabrics that breathe with you.
               </p>
               
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 pt-10 border-t border-slate-200">
                  <div className="space-y-3">
                     <span className="text-3xl font-black text-slate-900 tracking-tighter">Premium</span>
                     <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Sourcing</p>
                  </div>
                  <div className="space-y-3">
                     <span className="text-3xl font-black text-slate-900 tracking-tighter">Zero</span>
                     <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Waste Design</p>
                  </div>
               </div>

               <div className="pt-6">
                  <Link to="/about" className="btn-secondary rounded-full px-12">
                     Learn More
                  </Link>
               </div>
            </div>
         </div>
         
         {/* Decorative Element */}
         <div className="absolute top-1/2 left-0 -translate-y-1/2 text-[15vw] font-black text-slate-200/20 select-none pointer-events-none tracking-tighter italic opacity-50 uppercase">
            CULTURE
         </div>
      </section>

      {/* 
        NEWSLETTER - BOLD CALL TO ACTION
      */}
      <section className="py-40 bg-white">
        <div className="container-wide">
           <div className="bg-slate-900 rounded-[4rem] p-12 md:p-24 text-center relative overflow-hidden group">
              <div className="relative z-10 space-y-10">
                 <h2 className="text-5xl md:text-8xl font-black tracking-ultra-tight text-white leading-[1.1] mb-8">
                    Join the <br /><span className="text-[var(--accent)] italic">Movement.</span>
                 </h2>
                 <p className="text-slate-400 text-lg md:text-xl font-medium max-w-2xl mx-auto">
                    Subscribe for exclusive access to drops, community events, and 15% off your first order.
                 </p>
                 
                 <form className="flex flex-col sm:flex-row max-w-2xl mx-auto gap-4 pt-6" onSubmit={(e) => e.preventDefault()}>
                   <input 
                     type="email" 
                     placeholder="Enter your email"
                     required
                     className="flex-1 bg-white/10 border border-white/10 rounded-2xl px-8 py-5 text-white font-bold focus:outline-none focus:ring-2 focus:ring-indigo-600 transition-all placeholder:text-slate-500"
                   />
                   <button type="submit" className="bg-indigo-700 text-white px-12 py-5 rounded-2xl font-black hover:bg-indigo-800 transition-all shadow-xl shadow-indigo-600/20 whitespace-nowrap">
                      Sign Up
                   </button>
                 </form>
              </div>
              
              {/* Background Glow */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-700/10 rounded-full blur-[120px] pointer-events-none group-hover:bg-indigo-700/20 transition-all duration-1000" />
           </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
