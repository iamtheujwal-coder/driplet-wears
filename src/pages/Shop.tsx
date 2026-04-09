import { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, ChevronDown, Frown, X } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import productsData from '../data/products.json';
import { motion, AnimatePresence } from 'framer-motion';

const Shop = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSort, setActiveSort] = useState('Featured');
  const [isFilterOpen, setIsFilterOpen] = useState(true);

  const categories = ['All', 'Hoodies', 'Tees', 'Bottoms', 'Accessories'];
  const sortOptions = ['Featured', 'Price: Low to High', 'Price: High to Low', 'Newest'];

  const filteredAndSortedProducts = useMemo(() => {
    let result = productsData.filter(product => {
      const matchCategory = activeCategory === 'All' || product.category === activeCategory;
      const matchSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCategory && matchSearch;
    });

    switch (activeSort) {
      case 'Price: Low to High':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'Price: High to Low':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'Newest':
        result.sort((a, b) => b.id - a.id);
        break;
      case 'Featured':
      default:
        break;
    }

    return result;
  }, [activeCategory, searchQuery, activeSort]);

  return (
    <div className="min-h-screen bg-white pt-40 pb-32">
      <div className="container-wide">
        
        {/* SHOP HEADER */}
        <div className="mb-20 flex flex-col md:flex-row justify-between items-end gap-10">
           <div className="space-y-6">
              <span className="text-[10px] font-black tracking-[0.5em] text-indigo-700 uppercase">Driplet / Official Shop</span>
              <h1 className="h1 tracking-ultra-tight">
                {activeCategory === 'All' ? 'The Collection.' : activeCategory + '.'}
              </h1>
              <p className="text-xl text-slate-500 font-medium max-w-xl">
                Curation of technical silhouettes and premium fabrics engineered for Mumbai's urban climate.
              </p>
           </div>
           
           <div className="flex items-center gap-6 w-full md:w-auto">
              <div className="relative group flex-1 md:w-80">
                 <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-700 transition-colors" size={20} />
                 <input 
                    type="text" 
                    placeholder="Search collection..." 
                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-5 pl-16 pr-8 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:bg-white transition-all"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                 />
              </div>
              
              <button 
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className={`btn-secondary px-8 flex items-center gap-3 transition-all ${isFilterOpen ? 'bg-slate-900 text-white border-slate-900' : ''}`}
              >
                <SlidersHorizontal size={18} />
                <span className="uppercase tracking-widest text-[10px] font-black">Filters</span>
              </button>
           </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-16">
          {/* FILTER SIDEBAR - PREMIUM DRAWER STYLE */}
          <AnimatePresence>
            {isFilterOpen && (
              <motion.div 
                initial={{ width: 0, opacity: 0, x: -20 }}
                animate={{ width: 300, opacity: 1, x: 0 }}
                exit={{ width: 0, opacity: 0, x: -20 }}
                transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                className="hidden lg:block shrink-0"
              >
                <div className="sticky top-40 space-y-12">
                    <div className="space-y-8">
                        <div>
                           <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-6">Categories</h3>
                           <div className="flex flex-col gap-3">
                               {categories.map(cat => (
                                   <button
                                       key={cat}
                                       onClick={() => setActiveCategory(cat)}
                                       className={`group flex items-center justify-between text-left px-4 py-3 rounded-xl text-sm font-black transition-all ${
                                         activeCategory === cat 
                                           ? 'bg-indigo-700 text-white shadow-lg shadow-indigo-700/20' 
                                           : 'text-slate-900 hover:bg-slate-50'
                                       }`}
                                   >
                                       <span className="tracking-tight">{cat}</span>
                                       <span className={`text-[10px] ${activeCategory === cat ? 'text-white/60' : 'text-slate-400'}`}>
                                         {productsData.filter(p => cat === 'All' || p.category === cat).length}
                                       </span>
                                   </button>
                               ))}
                           </div>
                        </div>

                        <div className="pt-8 border-t border-slate-100">
                           <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-6">Sort Ordering</h3>
                           <div className="flex flex-col gap-3">
                               {sortOptions.map(sort => (
                                   <button 
                                       key={sort} 
                                       onClick={() => setActiveSort(sort)}
                                       className={`text-left px-4 py-3 rounded-xl text-sm font-black transition-all ${
                                         activeSort === sort 
                                           ? 'bg-slate-900 text-white' 
                                           : 'text-slate-900 hover:bg-slate-50'
                                       }`}
                                   >
                                       {sort}
                                   </button>
                               ))}
                           </div>
                        </div>
                    </div>
                    
                    {/* Newsletter in Sidebar */}
                    <div className="p-8 bg- param($m) $m.Value -replace 'blue-', 'indigo-'  rounded-[2rem] space-y-4">
                        <p className="text-xs font-black text-indigo-700 uppercase tracking-widest">Driplet Club</p>
                        <p className="text-sm font-bold text-slate-900 leading-relaxed">Join for early access to seasonal drops.</p>
                        <button className="w-full py-3 bg-white border border- param($m) $m.Value -replace 'blue-', 'indigo-'  rounded-xl text-[10px] font-black uppercase tracking-widest text-indigo-700 hover:bg-indigo-700 hover:text-white transition-all">
                           Subscribe
                        </button>
                    </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* PRODUCT GRID */}
          <div className="flex-1">
            <div className="mb-10 flex items-center justify-between pb-6 border-b border-slate-100">
               <span className="text-sm font-bold text-slate-400">
                  Showing <span className="text-slate-900">{filteredAndSortedProducts.length}</span> results
               </span>
               <div className="flex items-center gap-2">
                  {activeCategory !== 'All' && (
                     <button 
                        onClick={() => setActiveCategory('All')}
                        className="flex items-center gap-2 px-3 py-1 bg-slate-100 rounded-full text-[10px] font-black uppercase tracking-widest text-slate-500 hover:bg-slate-200 transition-colors"
                     >
                        {activeCategory} <X size={12} />
                     </button>
                  )}
               </div>
            </div>

            {filteredAndSortedProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-16">
                {filteredAndSortedProducts.map((product, i) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05, duration: 0.5 }}
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="py-40 flex flex-col items-center justify-center text-center px-4">
                 <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mb-8">
                    <Frown size={40} className="text-slate-300" />
                 </div>
                 <h2 className="text-3xl font-black tracking-tight text-slate-900 mb-4">No Matches Found</h2>
                 <p className="text-slate-500 font-medium mb-12 max-w-md">Our intelligence couldn't locate any items matching your current filters.</p>
                 <button 
                    onClick={() => {setSearchQuery(''); setActiveCategory('All'); setActiveSort('Featured');}}
                    className="btn-primary"
                 >
                    Reset Collection
                 </button>
              </div>
            )}
            
            {/* PAGINATION */}
            {filteredAndSortedProducts.length > 0 && (
                <div className="mt-32 flex flex-col items-center gap-8">
                    <div className="flex items-center gap-4">
                       {[1, 2, 3].map(page => (
                          <button key={page} className={`w-12 h-12 rounded-2xl font-black text-sm transition-all ${page === 1 ? 'bg-slate-900 text-white shadow-xl shadow-slate-900/20' : 'bg-slate-50 text-slate-900 hover:bg-slate-100'}`}>
                             {page}
                          </button>
                       ))}
                    </div>
                    <button className="text-sm font-black uppercase tracking-[0.3em] text-slate-400 hover:text-indigo-700 transition-colors">
                       Load More
                    </button>
                </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;
