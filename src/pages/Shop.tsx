import { useState } from 'react';
import ProductCard from '../components/ProductCard';
import { useProducts } from '../context/ProductContext';
import type { Product } from '../context/ProductContext';
import { Filter, ChevronDown, Loader2 } from 'lucide-react';

const Shop = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortBy] = useState('recommended');
  const { products, loading } = useProducts();

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter((p: Product) => p.category.toLowerCase() === selectedCategory.toLowerCase());

  const categories = ['all', 'men', 'women', 'kids', 'home', 'beauty'];
  const brands = ['Nike', 'Adidas', 'Puma', 'Roadster', 'HRX', 'Levis'];
  const discounts = ['10% and above', '20% and above', '30% and above', '40% and above', '50% and above'];

  return (
    <div className="bg-white pt-[100px] pb-20">
      <div className="max-w-[1600px] mx-auto px-4 md:px-10">
        
        {/* Breadcrumbs & Product Count */}
        <div className="flex items-center gap-2 text-[14px] mb-8">
           <span className="text-[#696b79] cursor-pointer hover:text-[#282c3f]">Home</span>
           <span className="text-[#696b79]">/</span>
           <span className="font-bold text-[#282c3f] uppercase">{selectedCategory} wear</span>
           <span className="text-[#696b79] ml-2 font-normal"> - {filteredProducts.length} items</span>
        </div>

        <div className="flex gap-8">
          
          {/* Left Sidebar Filters - Desktop */}
          <aside className="hidden lg:block w-[260px] shrink-0">
             <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#eaeaec]">
                <h2 className="text-[16px] font-bold text-[#282c3f] uppercase tracking-wide">Filters</h2>
                <button className="text-[12px] font-bold text-[#ff3f6c] uppercase hover:underline">Clear All</button>
             </div>

             {/* Categories */}
             <div className="mb-8">
                <h3 className="text-[14px] font-bold text-[#282c3f] uppercase mb-4">Categories</h3>
                <div className="space-y-3">
                   {categories.map(cat => (
                     <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                        <input 
                          type="checkbox" 
                          checked={selectedCategory === cat}
                          onChange={() => setSelectedCategory(cat)}
                          className="w-4 h-4 accent-[#ff3f6c]"
                        />
                        <span className="text-[14px] text-[#282c3f] capitalize group-hover:text-[#ff3f6c]">{cat}</span>
                     </label>
                   ))}
                </div>
             </div>

             {/* Brands */}
             <div className="mb-8 pt-6 border-t border-[#eaeaec]">
                <h3 className="text-[14px] font-bold text-[#282c3f] uppercase mb-4">Brand</h3>
                <div className="space-y-3">
                   {brands.map(brand => (
                     <label key={brand} className="flex items-center gap-3 cursor-pointer group">
                        <input type="checkbox" className="w-4 h-4 accent-[#ff3f6c]" />
                        <span className="text-[14px] text-[#282c3f] group-hover:text-[#ff3f6c]">{brand}</span>
                     </label>
                   ))}
                </div>
                <button className="text-[13px] text-[#ff3f6c] font-bold mt-4">+ 108 More</button>
             </div>

             {/* Discount Range */}
             <div className="mb-8 pt-6 border-t border-[#eaeaec]">
                <h3 className="text-[14px] font-bold text-[#282c3f] uppercase mb-4">Discount Range</h3>
                <div className="space-y-3">
                   {discounts.map(disc => (
                     <label key={disc} className="flex items-center gap-3 cursor-pointer group">
                        <input type="radio" name="discount" className="w-4 h-4 accent-[#ff3f6c]" />
                        <span className="text-[14px] text-[#282c3f] group-hover:text-[#ff3f6c]">{disc}</span>
                     </label>
                   ))}
                </div>
             </div>
          </aside>

          {/* Main Content Area */}
          <main className="flex-1">
             
             {/* Toolbar */}
             <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-4 border-b border-[#eaeaec]">
                <div className="flex flex-wrap items-center gap-4 md:gap-8">
                   <div className="flex items-center gap-2 cursor-pointer group">
                      <span className="text-[14px] text-[#282c3f] group-hover:text-[#ff3f6c]">Bundles</span>
                      <ChevronDown size={14} className="text-[#696b79]" />
                   </div>
                   <div className="flex items-center gap-2 cursor-pointer group">
                      <span className="text-[14px] text-[#282c3f] group-hover:text-[#ff3f6c]">Country of Origin</span>
                      <ChevronDown size={14} className="text-[#696b79]" />
                   </div>
                   <div className="flex items-center gap-2 cursor-pointer group">
                      <span className="text-[14px] text-[#282c3f] group-hover:text-[#ff3f6c]">Size</span>
                      <ChevronDown size={14} className="text-[#696b79]" />
                   </div>
                </div>

                <div className="relative group min-w-[200px] md:min-w-[240px]">
                   <div className="flex items-center justify-between border border-[#d4d5d9] px-4 py-2 cursor-pointer rounded-sm hover:border-[#282c3f]">
                      <span className="text-[14px] text-[#282c3f]">Sort by : <span className="font-bold">{sortBy}</span></span>
                      <ChevronDown size={16} />
                   </div>
                </div>
             </div>

             {/* Grid */}
             {loading ? (
                 <div className="flex justify-center items-center py-32">
                     <Loader2 className="animate-spin text-[#ff3f6c] w-12 h-12" />
                 </div>
             ) : (
                 <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-1 md:gap-x-8 md:gap-y-12 bg-[#eaeaec] md:bg-transparent pb-4 md:pb-0">
                    {filteredProducts.map((product: Product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                 </div>
             )}

             {/* Mobile Filter Trigger */}
             <div className="lg:hidden fixed bottom-8 left-1/2 -translate-x-1/2 z-50">
                <button className="bg-[#282c3f] text-white px-8 py-3 rounded-full flex items-center gap-3 shadow-xl font-bold uppercase tracking-widest text-sm">
                   <Filter size={18} /> Filter
                </button>
             </div>

          </main>
        </div>
      </div>
    </div>
  );
};

export default Shop;
