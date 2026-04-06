import { useState, useMemo } from 'react';
// @ts-ignore
import { Search, X, SlidersHorizontal } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import productsData from '../data/products.json';
// @ts-ignore
import { motion, AnimatePresence } from 'framer-motion';

const Shop = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isFilterOpen, setIsFilterOpen] = useState(true);

  const categories = ['All', 'Hoodies', 'Tees', 'Bottoms', 'Accessories'];

  const filteredProducts = useMemo(() => {
    return productsData.filter(product => {
      const matchCategory = activeCategory === 'All' || product.category === activeCategory;
      const matchSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-white pt-48 pb-32">
      <div className="container-wide">
        {/* CATEGORY_ICON_BAR_MINI */}
        <div className="flex overflow-x-auto pb-12 gap-12 no-scrollbar mb-16 border-b border-black/5">
          {[
            { name: 'CLOTHING', icon: '👕', cat: 'Clothing' },
            { name: 'HOODIES', icon: '🧥', cat: 'Hoodies' },
            { name: 'TEES', icon: '👕', cat: 'Tees' },
            { name: 'BOTTOMS', icon: '👖', cat: 'Bottoms' },
            { name: 'ACCESSORIES', icon: '🕶️', cat: 'Accessories' },
          ].map((item) => (
            <button 
              key={item.name} 
              onClick={() => setActiveCategory(item.cat)}
              className={`group flex flex-col items-center gap-3 min-w-[80px] transition-all ${activeCategory === item.cat ? 'opacity-100 scale-110' : 'opacity-40 hover:opacity-100'}`}
            >
              <div className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-500 ${activeCategory === item.cat ? 'bg-black text-white shadow-xl' : 'bg-[#f6f6f6] group-hover:bg-stone-200'}`}>
                 <span className="text-xl">{item.icon}</span>
              </div>
              <span className={`mono text-[8px] font-black tracking-widest ${activeCategory === item.cat ? 'text-black' : 'text-stone-400'}`}>
                {item.name}
              </span>
            </button>
          ))}
        </div>
        
        {/* CATALOG_HEADER */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 border-b border-black/5 pb-12 gap-8">
           <motion.div
             initial={{ opacity: 0, x: -30 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ duration: 0.8 }}
           >
             <span className="mono font-bold text-[10px] tracking-[0.4em] text-stone-400 block mb-4 uppercase">DRP_INDEX_V2.0</span>
             <h1 className="h1 lowercase">/ {activeCategory}</h1>
           </motion.div>
           
           <div className="flex items-center gap-12 w-full md:w-auto">
              <div className="relative group flex-1 md:w-80">
                 <Search className="absolute left-0 top-1/2 -translate-y-1/2 text-stone-300 group-hover:text-black transition-colors" size={16} />
                 <input 
                    type="text" 
                    placeholder="SEARCH_CATALOG" 
                    className="w-full bg-transparent border-b border-stone-200 py-3 pl-8 text-[11px] font-bold mono focus:outline-none focus:border-black transition-all uppercase"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                 />
              </div>
              <button 
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className="hidden md:flex items-center gap-3 mono font-bold text-[10px] tracking-widest hover:text-stone-400 transition-colors"
              >
                <SlidersHorizontal size={14} />
                {isFilterOpen ? 'HIDE_FILTERS' : 'SHOW_FILTERS'}
              </button>
           </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-16">
          {/* FILTER_SIDEBAR */}
          <AnimatePresence>
            {isFilterOpen && (
              <motion.div 
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: 260, opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                className="hidden lg:block shrink-0 border-r border-black/5 pr-12"
              >
                <div className="space-y-16 sticky top-48">
                    <div className="space-y-8">
                        <span className="mono text-[10px] font-bold tracking-[0.3em] text-stone-400 uppercase">CATEGORIES</span>
                        <div className="flex flex-col gap-6">
                            {categories.map(cat => (
                                <button
                                    key={cat}
                                    onClick={() => setActiveCategory(cat)}
                                    className={`group flex items-center justify-between mono text-[11px] font-bold tracking-widest uppercase transition-all ${activeCategory === cat ? 'text-black pl-4 border-l-2 border-black' : 'text-stone-400 hover:text-black'}`}
                                >
                                    {cat}
                                    <span className="text-[9px] opacity-30 font-mono">[{productsData.filter(p => cat === 'All' || p.category === cat).length}]</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-8">
                        <span className="mono text-[10px] font-bold tracking-[0.3em] text-stone-400 uppercase">SORT_ORDER</span>
                        <div className="flex flex-col gap-6">
                            {['NEWEST', 'PRICE:LOW-HIGH', 'PRICE:HIGH-LOW'].map(sort => (
                                <button key={sort} className="mono text-[11px] font-bold tracking-widest text-stone-400 hover:text-black text-left uppercase">
                                    {sort}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="pt-12 border-t border-black/5">
                         <p className="mono text-[9px] font-bold text-stone-300 tracking-widest uppercase leading-loose">
                            INVENTORY_STATUS: OPTIMIZED <br /> 
                            ALL_UNITS_AUTHENTICATED
                         </p>
                    </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* PRODUCT_GRID */}
          <div className="flex-1">
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-24">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="py-48 flex flex-col items-center bg-stone-50 border border-black/5">
                 <X size={32} className="text-stone-200 mb-8" />
                 <h2 className="text-xl font-black tracking-tight uppercase text-stone-400 mb-4 italic">ZERO_UNITS_MATCHED</h2>
                 <p className="mono text-[10px] font-bold uppercase tracking-[0.3em] text-stone-300">SYSTEM_RETRY_REQUIRED</p>
                 <button 
                    onClick={() => {setSearchQuery(''); setActiveCategory('All');}}
                    className="mt-12 mono text-[10px] font-black tracking-[0.4em] uppercase border-b border-black pb-2 hover:opacity-50 transition-opacity"
                 >
                    CLEAR_ALL_FILTERS
                 </button>
              </div>
            )}
            
            {/* PAGINATION_CONTROL */}
            {filteredProducts.length > 0 && (
                <div className="mt-40 pt-16 border-t border-black/5 flex flex-col items-center">
                    <button className="mono font-bold text-[11px] tracking-[0.2em] px-12 py-5 border border-black hover:bg-black hover:text-white transition-all">
                        LOAD_MORE_UNITS
                    </button>
                    <div className="mt-10 flex items-center gap-4 mono text-[10px] font-bold text-stone-300">
                        <span>PAGE_01</span>
                        <div className="w-12 h-[1px] bg-stone-200"></div>
                        <span>PAGE_05</span>
                    </div>
                </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;
