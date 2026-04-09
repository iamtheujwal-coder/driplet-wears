import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  isNew?: boolean;
}

const ProductCard = ({ product }: { product: Product }) => {
  const { addToCart } = useCart();

  return (
    <div className="product-card group relative flex flex-col h-full bg-white">
      {/* Product Image */}
      <div className="product-image-container flex-shrink-0">
        <Link to={`/product/${product.id}`} className="block w-full h-full">
          <img 
            src={product.image} 
            alt={product.name}
            className="product-image"
            loading="lazy"
          />
        </Link>
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2 z-10">
           {product.isNew && (
             <span className="bg-indigo-700 text-white px-2 py-1 text-[10px] sm:text-xs font-bold uppercase tracking-wider rounded-sm shadow-sm">
               New
             </span>
           )}
        </div>

        {/* Quick Add Button */}
        <div className="absolute bottom-4 left-0 right-0 px-4 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300 z-20">
           <button 
             onClick={(e) => {
               e.preventDefault();
               addToCart({ ...product, quantity: 1 })
             }}
             className="w-full bg-white text-slate-900 border border-slate-200 py-3 font-semibold text-sm flex items-center justify-center gap-2 hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-colors rounded-md shadow-lg"
           >
              <ShoppingCart size={16} />
              Quick Add
           </button>
        </div>
      </div>

      {/* Product Information */}
      <div className="p-5 flex flex-col flex-1">
        <div className="mb-2">
           <p className="text-xs text-slate-500 font-medium uppercase tracking-wider mb-1">
              {product.category}
           </p>
           <h3 className="text-base font-bold text-slate-900 leading-tight group-hover:text-indigo-700 transition-colors line-clamp-2">
              <Link to={`/product/${product.id}`}>{product.name}</Link>
           </h3>
        </div>
        
        <div className="mt-auto pt-4 flex items-center justify-between">
           <p className="text-lg font-black text-slate-900">₹{product.price}</p>
           <div className="flex gap-1">
              {/* Optional Color dots if we want to show variants later */}
           </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
