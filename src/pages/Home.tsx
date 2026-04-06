import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import productsData from '../data/products.json';

const Home = () => {
  const featuredProducts = productsData.slice(0, 3); // 3-column flagship view

  const collections = [
    { title: 'PREMIUM_TEES', image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=2574&auto=format&fit=crop', path: '/shop' },
    { title: 'DENIM_UNITS', image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=2564&auto=format&fit=crop', path: '/shop' },
    { title: 'SYSTEM_ACC', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=2599&auto=format&fit=crop', path: '/shop' },
  ];

  return (
    <div className="flex flex-col pt-32">
      {/* SECTION_01: EDITORIAL_HERO */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden border-b border-black/5">
        <div className="container-wide grid grid-cols-1 lg:grid-cols-12 gap-12 items-center h-full">
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 z-10"
          >
            <span className="mono font-bold text-[10px] tracking-[0.4em] mb-8 block text-stone-400">PROJECT_01 // SUMMER26</span>
            <h1 className="mb-12">
              URBAN <br /> 
              <span className="text-stone-300">SYNDICATE</span>
            </h1>
            <p className="mono font-bold text-[11px] leading-loose max-w-sm mb-12 text-stone-500">
              HIGH_PERFORMANCE_GEAR FOR THE MODERN METROPOLIS. ENGINEERD FOR UTILITY. CRAFTED FOR THE STREETS.
            </p>
            <Link to="/shop" className="btn-flagship group">
              DISCOVER_DROP <ArrowRight size={18} className="ml-4 transition-transform group-hover:translate-x-2" />
            </Link>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2 }}
            className="lg:col-span-6 h-[70vh] lg:h-[80vh] relative group"
          >
            <div className="w-full h-full bg-stone-100 overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1554568218-0f1715e72254?q=80&w=2574&auto=format&fit=crop" 
                alt="Editorial Hero" 
                className="w-full h-full object-cover transition-transform duration-[3s] group-hover:scale-105"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white p-6 border border-black/5 shadow-xl hidden sm:block">
               <span className="mono font-bold text-[9px] text-stone-400 block mb-2 tracking-[0.3em]">GEAR_SPEC</span>
               <p className="text-sm font-black">HEAVY_COTTON_TEES_V01</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION_02: CATEGORY_ICON_BAR */}
      <section className="bg-white py-12 border-b border-black/5">
        <div className="container-wide flex flex-wrap justify-center gap-4 sm:gap-12 md:gap-16">
          {[
            { name: 'CLOTHING', icon: '👕', path: '/shop?cat=clothing' },
            { name: 'HOODIES', icon: '🧥', path: '/shop?cat=hoodies' },
            { name: 'SHIRTS', icon: '👔', path: '/shop?cat=shirts' },
            { name: 'SHACKETS', icon: '🧥', path: '/shop?cat=shackets' },
            { name: 'JACKETS', icon: '🧥', path: '/shop?cat=jackets' },
            { name: 'TOPS', icon: '👚', path: '/shop?cat=tops' },
            { name: 'ACCESSORIES', icon: '🕶️', path: '/shop?cat=accessories' },
          ].map((item) => (
            <Link 
              key={item.name} 
              to={item.path}
              className="group flex flex-col items-center gap-3 min-w-[80px]"
            >
              <div className="w-16 h-16 rounded-full bg-[#f8f8f8] flex items-center justify-center transition-all duration-500 group-hover:bg-black group-hover:scale-110 group-hover:shadow-xl">
                 <span className="text-2xl group-hover:scale-125 transition-transform duration-500">{item.icon}</span>
              </div>
              <span className="mono text-[9px] font-black tracking-[0.15em] text-stone-400 group-hover:text-black transition-colors">
                {item.name}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* SECTION_03: BRAND_MARQUEE_SUB */}
      <div className="marquee-container bg-stone-50 !text-black border-b border-black/5">
        <div className="marquee-content py-4">
          {[...Array(10)].map((_, i) => (
            <span key={i} className="mono text-[11px] font-bold px-12 opacity-30">
              AUTHENTIC_DRIPLET_GEAR // QUALITY_DENIM_RESERVE // LIMITED_ACCESSORY_UNIT // 100%_STREET_GRADE
            </span>
          ))}
        </div>
      </div>

      {/* SECTION_03: FLAGSHIP_COLLECTIONS */}
      <section className="section-pad-lg container-wide">
        <div className="flex justify-between items-end mb-16 px-4">
          <div>
             <span className="mono font-bold text-[10px] tracking-[0.3em] text-stone-400 block mb-4">ARCHIVE</span>
             <h2 className="h2">COLLECTIONS</h2>
          </div>
          <Link to="/shop" className="mono font-bold text-[10px] border-b-2 border-black pb-2 hover:opacity-50 transition-opacity">
            EXPLORE_ALL_UNITS
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {collections.map((col, i) => (
            <Link to={col.path} key={i} className="group relative overflow-hidden aspect-[3/4]">
               <img 
                src={col.image} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                alt={col.title}
               />
               <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors" />
               <div className="absolute bottom-10 left-10 text-white">
                  <h3 className="text-3xl font-black italic tracking-tighter uppercase">{col.title}</h3>
                  <span className="mono text-[10px] font-bold flex items-center gap-4 mt-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all">
                    VIEW_PRODUCT <ArrowRight size={14} />
                  </span>
               </div>
            </Link>
          ))}
        </div>
      </section>

      {/* SECTION_04: SYSTEM_FEATURED_GRID */}
      <section className="section-pad-lg bg-stone-50 border-y border-black/5">
        <div className="container-wide">
           <div className="text-center mb-24">
              <span className="mono font-bold text-[10px] tracking-[0.3em] text-stone-400 block mb-6">SYSTEM_DROP_01</span>
              <h2 className="h2">FEATURED_HITS</h2>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
             {featuredProducts.map((product, i) => (
               <motion.div
                 key={product.id}
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ delay: i * 0.1 }}
               >
                 <ProductCard product={product} />
               </motion.div>
             ))}
           </div>
        </div>
      </section>

      {/* SECTION_05: BRAND_MANIFESTO */}
      <section className="section-pad-lg container-wide text-center">
         <div className="max-w-4xl mx-auto">
            <h2 className="h2 mb-12">DRIPLET_SYNDICATE</h2>
            <p className="text-2xl md:text-4xl font-black tracking-tight leading-tight uppercase mb-16 italic">
              "WE REJECT THE ORDINARY. WE MERGE ARCHITECTURAL PRECISION WITH UNFILTERED STREET ENERGY. EVERY STITCH IS A STATEMENT OF URBAN SOVEREIGNTY."
            </p>
            <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto pt-12 border-t border-black/5">
               <div>
                  <span className="text-2xl font-black block mb-2">2K26</span>
                  <span className="mono text-[9px] font-bold text-stone-400">EST_ERA</span>
               </div>
               <div>
                  <span className="text-2xl font-black block mb-2">100%</span>
                  <span className="mono text-[9px] font-bold text-stone-400">URBAN_CERT</span>
               </div>
               <div>
                  <span className="text-2xl font-black block mb-2">INF_</span>
                  <span className="mono text-[9px] font-bold text-stone-400">LOG_MODES</span>
               </div>
            </div>
         </div>
      </section>

      {/* SECTION_06: UNIT_SIGNUP */}
      <section className="section-pad-lg bg-black text-white">
         <div className="container-wide flex flex-col md:flex-row justify-between items-center gap-16">
            <div className="max-w-md">
               <h2 className="h2 text-white mb-6">JOIN_THE_UNIT</h2>
               <p className="mono font-bold text-[11px] text-stone-400 leading-loose">
                 SUBMIT YOUR CREDENTIALS FOR EARLY ACCESS TO HIGH-DEMAND DROPS AND SYSTEM NOTIFICATIONS.
               </p>
            </div>
            <div className="flex-1 w-full max-w-xl flex gap-4">
               <input 
                type="email" 
                placeholder="ENTER_UPLINK_IDENTITY" 
                className="flex-1 bg-stone-900 border border-stone-800 px-8 py-5 mono text-xs focus:outline-none focus:border-stone-500 transition-colors uppercase font-bold"
               />
               <button className="bg-white text-black px-10 py-5 mono text-[11px] font-bold hover:bg-stone-200 transition-colors">
                 UPLINK
               </button>
            </div>
         </div>
      </section>
    </div>
  );
};

export default Home;
