import { Link } from 'react-router-dom';
import { Star, Heart } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';

interface Product {
  id: number | string;
  name: string;
  price: number;
  image: string;
  category: string;
}

const ProductCard = ({ product }: { product: Product }) => {
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();
  
  const originalPrice = Math.floor(product.price * 1.6);
  const discountPercent = 40;
  const rating = (4.0 + Math.random() * 0.9).toFixed(1);
  const reviewsCount = Math.floor(Math.random() * 400) + 50;

  const isWishlisted = isInWishlist(product.id);

  const toggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isWishlisted) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  return (
    <div className="group relative flex flex-col h-full bg-white transition-all duration-300">
      <Link to={`/product/${product.id}`} className="block relative aspect-[3/4] overflow-hidden bg-[#f5f5f6]">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          loading="lazy"
        />
        
        {/* Myntra Rating Badge */}
        <div className="absolute bottom-2 left-2 bg-white/90 px-1.5 py-0.5 rounded-sm flex items-center gap-1 shadow-sm opacity-90">
           <span className="text-[10px] font-bold text-[#282c3f]">{rating}</span>
           <Star size={10} className="fill-[#14958f] text-[#14958f]" />
           <span className="text-[10px] text-[#282c3f] border-l border-[#d4d5d9] pl-1 font-bold">{reviewsCount}</span>
        </div>

        {/* Wishlist Heart Overlay */}
        <button 
          onClick={toggleWishlist}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/80 hover:bg-white flex items-center justify-center shadow-sm z-10"
        >
          <Heart 
            size={18} 
            className={`${isWishlisted ? 'fill-[#ff3f6c] text-[#ff3f6c]' : 'text-[#282c3f]'} transition-colors`} 
          />
        </button>
      </Link>

      <div className="p-2 md:p-3 flex flex-col flex-1">
        <div className="mb-1">
           <h4 className="text-[12px] md:text-[14px] font-bold text-[#282c3f] uppercase tracking-wide truncate">
              DRIPLET PREMIUM
           </h4>
           <h3 className="text-[11px] md:text-[14px] text-[#535766] truncate font-normal leading-tight">
              {product.name}
           </h3>
        </div>
        
        <div className="mt-1 md:mt-2 flex flex-wrap items-center gap-1 md:gap-2">
           <span className="text-[12px] md:text-[14px] font-[700] text-[#282c3f]">Rs. {product.price}</span>
           <span className="text-[10px] md:text-[12px] text-[#7e818c] line-through font-normal">Rs. {originalPrice}</span>
           <span className="text-[10px] md:text-[12px] text-[#ff905a] font-normal font-bold">({discountPercent}% OFF)</span>
        </div>
      </div>
      
      {/* Myntra-style hover overlay for "Wishlist" text */}
      <div className="absolute inset-x-0 bottom-[60px] bg-white opacity-0 group-hover:opacity-100 transition-opacity z-20 pointer-events-none md:pointer-events-auto h-12 flex items-center px-3 border border-[#eaeaec] border-t-0 shadow-lg">
         <button 
           onClick={toggleWishlist}
           className="w-full border border-[#d4d5d9] py-1.5 text-[12px] font-bold text-[#282c3f] uppercase hover:border-[#282c3f] transition-all flex items-center justify-center gap-2"
         >
            <Heart size={14} className={isWishlisted ? 'fill-[#ff3f6c] text-[#ff3f6c]' : ''} />
            {isWishlisted ? 'Wishlisted' : 'Wishlist'}
         </button>
      </div>
    </div>
  );
};

export default ProductCard;
