import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Search } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import productsData from '../data/products.json';

const Shop = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSort, setActiveSort] = useState('Recommended');

  const categories = ['All', 'Hoodies', 'Tees', 'Bottoms', 'Accessories'];
  const brands = ['Driplet', 'DRI by Driplet', 'Urban', 'Elegance'];
  const sortOptions = ['Recommended', 'Price: Low to High', 'Price: High to Low', 'Newest', 'Popularity'];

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
      default:
        break;
    }

    return result;
  }, [activeCategory, searchQuery, activeSort]);

  return (
    <div className="min-h-screen bg-white pt-24 pb-20">
      {/* Breadcrumbs & Meta */}
      <div className="max-w-[1600px] mx-auto px-4 py-4">
        <p className="text-[14px] text-[#282c3f]">
          <Link to="/" className="hover:font-bold">Home</Link> / <span className="font-bold">Clothing</span>
        </p>
        <h1 className="text-[16px] font-bold text-[#282c3f] mt-4 uppercase">
           {activeCategory} Clothing <span className="text-[#696b79] font-normal lowercase">- {filteredAndSortedProducts.length} items</span>
        </h1>
      </div>

      <div className="max-w-[1600px] mx-auto px-4 flex flex-col md:flex-row gap-0 border-t border-[#eaeaec]">
        
        {/* Filters Sidebar */}
        <aside className="hidden md:block w-[260px] flex-shrink-0 border-r border-[#eaeaec] pt-6 pr-4">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-[16px] font-bold text-[#282c3f] uppercase">Filters</h2>
            <button className="text-[#ff3f6c] text-[12px] font-bold uppercase" onClick={() => {setActiveCategory('All'); setSearchQuery('');}}>Clear All</button>
          </div>

          <div className="space-y-8">
            {/* Categories */}
            <div className="pb-6 border-b border-[#eaeaec]">
              <h3 className="text-[14px] font-bold text-[#282c3f] uppercase mb-4">Categories</h3>
              <div className="space-y-2">
                {categories.map(cat => (
                  <label key={cat} className="flex items-center gap-2 cursor-pointer group">
                    <input 
                      type="radio" 
                      name="category" 
                      checked={activeCategory === cat}
                      onChange={() => setActiveCategory(cat)}
                      className="accent-[#ff3f6c] w-4 h-4"
                    />
                    <span className={`text-[14px] ${activeCategory === cat ? 'text-[#ff3f6c] font-bold' : 'text-[#282c3f]'} group-hover:font-bold`}>{cat}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Brands */}
            <div className="pb-6 border-b border-[#eaeaec]">
              <h3 className="text-[14px] font-bold text-[#282c3f] uppercase mb-4">Brand</h3>
              <div className="space-y-2">
                {brands.map(brand => (
                  <label key={brand} className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="accent-[#ff3f6c] w-4 h-4" />
                    <span className="text-[14px] text-[#282c3f] hover:font-bold transition-all">{brand}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div className="pb-6 border-b border-[#eaeaec]">
              <h3 className="text-[14px] font-bold text-[#282c3f] uppercase mb-4">Price</h3>
              <div className="space-y-2">
                {['Rs. 499 to Rs. 1499', 'Rs. 1499 to Rs. 2499', 'Rs. 2499 to Rs. 3499'].map(range => (
                  <label key={range} className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="accent-[#ff3f6c] w-4 h-4" />
                    <span className="text-[14px] text-[#282c3f]">{range}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Main Product Area */}
        <main className="flex-1 pt-6 md:pl-8">
          {/* Sorting & Search */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#696b79]" size={16} />
              <input 
                type="text" 
                placeholder="Search..." 
                className="w-full bg-[#f5f5f6] border-none py-2 pl-10 pr-4 text-sm outline-none"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="relative group self-end sm:self-auto">
               <button className="border border-[#d4d5d9] px-4 py-2 flex items-center gap-8 text-[14px] text-[#282c3f] min-w-[200px] justify-between group">
                  <span>Sort by: <span className="font-bold">{activeSort}</span></span>
                  <ChevronDown size={16} className="text-[#696b79]" />
               </button>
               <div className="absolute top-full right-0 w-full bg-white border border-[#d4d5d9] shadow-xl z-30 hidden group-hover:block translate-y-[-1px]">
                  {sortOptions.map(option => (
                    <button 
                      key={option} 
                      onClick={() => setActiveSort(option)}
                      className="w-full text-left px-4 py-3 text-[14px] text-[#282c3f] hover:bg-[#f5f5f6]"
                    >
                      {option}
                    </button>
                  ))}
               </div>
            </div>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 border-t border-l border-[#eaeaec]">
             {filteredAndSortedProducts.map(product => (
               <div key={product.id} className="border-r border-b border-[#eaeaec]">
                  <ProductCard product={product} />
               </div>
             ))}
          </div>

          {filteredAndSortedProducts.length === 0 && (
            <div className="py-20 text-center">
               <h2 className="text-xl font-bold text-[#282c3f]">No products found</h2>
               <p className="text-[#696b79]">Try adjusting your filters or search query.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

import { Link } from 'react-router-dom';
export default Shop;
