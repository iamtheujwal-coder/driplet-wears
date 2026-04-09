import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  isNew?: boolean;
}

const ProductCard = ({ product }: { product: Product }) => {
  // Mocking original price and discount percent for Myntra aesthetic
  const originalPrice = Math.floor(product.price * 1.5);
  const discountPercent = 33;
  const rating = (4 + Math.random()).toFixed(1);
  const revCount = Math.floor(Math.random() * 200) + 10;

  return (
    <div className="product-card group relative flex flex-col h-full bg-white transition-all">
      {/* Product Image */}
      <div className="product-image-container flex-shrink-0 relative overflow-hidden">
        <Link to={`/product/${product.id}`} className="block w-full h-full">
          <img 
            src={product.image} 
            alt={product.name}
            className="product-image transition-transform duration-700 hover:scale-105"
            loading="lazy"
          />
        </Link>
        
        {/* Rating Badge (Always on image bottom-left) */}
        <div className="absolute bottom-2 left-2 bg-white/90 backdrop-blur-sm px-1.5 py-0.5 rounded-sm flex items-center gap-1 shadow-sm opacity-90">
           <span className="text-[10px] font-bold text-[#282c3f]">{rating}</span>
           <Star size={10} className="fill-[#14958f] text-[#14958f]" />
           <span className="text-[10px] text-[#282c3f] border-l border-slate-300 pl-1">{revCount}</span>
        </div>
      </div>

      {/* Product Information */}
      <div className="p-3 flex flex-col flex-1">
        <div className="mb-1">
           <h4 className="text-[14px] font-bold text-[#282c3f] uppercase tracking-wide">
              DRI <span className="text-[#696b79] font-normal lowercase tracking-normal">by Driplet</span>
           </h4>
           <h3 className="text-[14px] text-[#696b79] truncate font-normal">
              {product.name}
           </h3>
        </div>
        
        <div className="mt-2 flex items-center gap-2">
           <span className="text-[14px] font-bold text-[#282c3f]">₹{product.price}</span>
           <span className="text-[12px] text-[#696b79] line-through">₹{originalPrice}</span>
           <span className="text-[12px] text-[#ff905a] font-bold">({discountPercent}% OFF)</span>
        </div>
      </div>
      
      {/* Hover Information (Optional: Myntra sometimes shows a wishlisted overlay or size selection) */}
      <div className="absolute inset-x-0 bottom-0 bg-white p-3 translate-y-full group-hover:translate-y-0 transition-transform shadow-lg z-20 hidden md:block border border-[#eaeaec] border-t-0">
         <button className="w-full border border-[#d4d5d9] py-2 text-[12px] font-bold text-[#282c3f] uppercase hover:border-[#282c3f] transition-all">
            Add to Wishlist
         </button>
         <p className="text-[10px] text-[#696b79] mt-2 text-center uppercase tracking-wider">Sizes: S, M, L, XL</p>
      </div>
    </div>
  );
};

export default ProductCard;
