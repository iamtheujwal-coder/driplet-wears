import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingBag, Heart, Truck, ShieldCheck, RotateCcw, ChevronRight, Loader2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useProducts } from '../context/ProductContext';
import type { Product } from '../context/ProductContext';

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { getProductById, loading, products } = useProducts();
  const product = getProductById(id || '') as Product;
  
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const [selectedSize, setSelectedSize] = useState<string | null>(null);

  if (loading) {
    return (
      <div className="min-h-screen pt-32 pb-20 flex justify-center items-center">
        <Loader2 className="animate-spin text-[#ff3f6c] w-12 h-12" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen pt-32 pb-20 flex justify-center items-center">
        <h1 className="text-2xl font-bold">Product not found</h1>
      </div>
    );
  }

  const sizes = product.sizes || ['S', 'M', 'L', 'XL', 'XXL'];
  const wishlisted = isInWishlist(product.id);

  const handleToggleWishlist = () => {
    if (wishlisted) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  return (
    <div className="bg-white pt-[100px] pb-20">
      <div className="max-w-[1200px] mx-auto px-4">
        
        {/* Breadcrumbs */}
        <div className="flex flex-wrap items-center gap-1 md:gap-2 text-[12px] md:text-[14px] text-[#282c3f] mb-6 md:mb-8">
           <Link to="/" className="text-[#696b79] hover:text-[#282c3f]">Home</Link>
           <ChevronRight size={14} className="text-[#696b79]" />
           <Link to="/shop" className="text-[#696b79] hover:text-[#282c3f] capitalize">{product.category}</Link>
           <ChevronRight size={14} className="text-[#696b79]" />
           <span className="font-bold truncate">{product.name}</span>
        </div>

        <div className="flex flex-col md:flex-row gap-12">
          
          {/* Left: Image Gallery */}
          <div className="flex-1 space-y-4">
             <div className="aspect-[3/4] overflow-hidden bg-[#f5f5f6]">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
             </div>
             <div className="grid grid-cols-2 gap-4">
                <div className="aspect-[3/4] bg-[#f5f5f6]"><img src={product.image} className="w-full h-full object-cover opacity-80" /></div>
                <div className="aspect-[3/4] bg-[#f5f5f6]"><img src={product.image} className="w-full h-full object-cover opacity-80" /></div>
             </div>
          </div>

          {/* Right: Product Details (Sticky) */}
          <div className="flex-1 space-y-6 md:sticky md:top-[120px] h-fit">
             <div>
                <h1 className="text-[24px] font-[900] text-[#282c3f] mb-1">{product.name}</h1>
                <p className="text-[20px] text-[#696b79] font-normal">{product.category} Wear Special Edition</p>
             </div>

             <div className="flex items-center gap-4 py-2 border-y border-[#eaeaec]">
                <span className="text-[24px] font-bold text-[#282c3f]">₹{product.price}</span>
                <span className="text-[20px] text-[#696b79] line-through">₹{product.price + 500}</span>
                <span className="text-[20px] font-bold text-[#ff905a]">(40% OFF)</span>
             </div>
             <p className="text-[#03a685] font-bold text-sm">inclusive of all taxes</p>

             {/* Size Selector */}
             <div className="space-y-4 pt-4">
                <div className="flex items-center justify-between">
                   <h3 className="text-[16px] font-bold text-[#282c3f] uppercase">Select Size</h3>
                   <button className="text-[#ff3f6c] font-bold text-sm uppercase">Size Chart</button>
                </div>
                <div className="flex flex-wrap gap-3">
                   {sizes.map((size: string) => (
                     <button 
                       key={size}
                       onClick={() => setSelectedSize(size)}
                       className={`w-12 h-12 rounded-full border-2 flex items-center justify-center font-bold transition-all ${
                         selectedSize === size 
                           ? 'border-[#ff3f6c] text-[#ff3f6c]' 
                           : 'border-[#eaeaec] text-[#282c3f] hover:border-[#282c3f]'
                       }`}
                     >
                       {size}
                     </button>
                   ))}
                </div>
             </div>

             {/* Action Buttons */}
             <div className="flex gap-2 md:gap-4 pt-8 fixed md:static bottom-0 left-0 w-full bg-white p-4 md:p-0 border-t md:border-none border-[#eaeaec] z-50">
                <button 
                  onClick={() => addToCart({ ...product, size: selectedSize || 'M' })}
                  className="flex-1 bg-[#ff3f6c] text-white py-3 md:py-4 font-black flex items-center justify-center gap-2 md:gap-3 rounded-sm hover:bg-[#f33560] transition-colors uppercase tracking-wider text-[12px] md:text-[14px]"
                >
                   <ShoppingBag size={20} /> Add to Bag
                </button>
                <button 
                  onClick={handleToggleWishlist}
                  className={`flex-1 flex items-center justify-center gap-2 md:gap-3 py-3 md:py-4 font-black border-2 rounded-sm transition-all uppercase tracking-wider text-[12px] md:text-[14px] ${
                    wishlisted
                      ? 'bg-[#282c3f] border-[#282c3f] text-white'
                      : 'border-[#d4d5d9] text-[#282c3f] hover:border-[#282c3f]'
                  }`}
                >
                   <Heart size={20} fill={wishlisted ? "white" : "none"} /> 
                   {wishlisted ? 'Wishlisted' : 'Wishlist'}
                </button>
             </div>

             {/* Delivery Options */}
             <div className="pt-8 space-y-6">
                <h3 className="text-[16px] font-bold text-[#282c3f] uppercase flex items-center gap-3">
                   Delivery Options <Truck size={18} />
                </h3>
                <div className="flex items-center gap-2 max-w-[300px]">
                   <input 
                     type="text" 
                     placeholder="Enter Pincode" 
                     className="flex-1 border border-[#eaeaec] p-3 text-sm focus:outline-none focus:border-[#282c3f]"
                   />
                   <button className="text-[#ff3f6c] font-bold uppercase text-sm px-4">Check</button>
                </div>
                <p className="text-[12px] text-[#696b79]">Please enter PIN code to check delivery time & Pay on Delivery Availability</p>
                
                <div className="space-y-4 pt-4">
                   <div className="flex items-center gap-4">
                      <ShieldCheck size={20} className="text-[#696b79]" />
                      <span className="text-[14px] text-[#282c3f]">100% Original Products</span>
                   </div>
                   <div className="flex items-center gap-4">
                      <RotateCcw size={20} className="text-[#696b79]" />
                      <span className="text-[14px] text-[#282c3f]">Easy 14 days returns and exchanges</span>
                   </div>
                </div>
             </div>

          </div>
        </div>

        {/* Similar Products */}
        <section className="mt-16 md:mt-32 pt-12 md:pt-16 border-t border-[#eaeaec]">
           <h3 className="text-[18px] md:text-[20px] font-bold text-[#282c3f] uppercase mb-8 md:mb-12">More from Driplet</h3>
           <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-2 md:gap-8 bg-[#eaeaec] md:bg-transparent pb-4 md:pb-0">
              {products.slice(0, 5).map((p: Product) => (
                <Link key={p.id} to={`/product/${p.id}`} className="group bg-white p-2 flex flex-col md:p-0">
                   <div className="aspect-[3/4] overflow-hidden mb-2 md:mb-4 bg-[#f5f5f6]">
                      <img src={p.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                   </div>
                   <h4 className="text-[12px] md:text-[14px] font-bold text-[#282c3f] truncate">{p.name}</h4>
                   <p className="text-[10px] md:text-[12px] text-[#696b79] mb-1 md:mb-2">{p.category}</p>
                   <span className="text-[12px] md:text-[14px] font-bold text-[#282c3f]">₹{p.price}</span>
                </Link>
              ))}
           </div>
        </section>

      </div>
    </div>
  );
};

export default ProductDetail;
