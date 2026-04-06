import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
}

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { addToCart } = useCart();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="group cursor-pointer"
    >
      <div className="product-backdrop relative overflow-hidden bg-[#f6f6f6]">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-105"
        />
        
        {/* TOP_LEFT: BADGE */}
        <div className="badge-arrival">
           NEW ARRIVAL
        </div>

        {/* TOP_RIGHT: WISHLIST */}
        <button className="absolute top-4 right-4 z-20 p-2 bg-white/80 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white hover:scale-110">
          <Heart size={16} className="text-stone-400 group-hover:text-black transition-colors" />
        </button>

        {/* BOTTOM_OVERLAY: QUICK_ADD */}
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-center pb-8 p-4">
            <button 
                onClick={(e) => {
                  e.preventDefault();
                  addToCart(product);
                }}
                className="w-full bg-white text-black py-4 text-[10px] font-black tracking-[0.2em] uppercase transition-all hover:bg-black hover:text-white transform translate-y-4 group-hover:translate-y-0 duration-500"
            >
                ADD TO CART
            </button>
        </div>
      </div>

      <div className="mt-4 space-y-1">
        <h3 className="text-xs font-black tracking-wider uppercase text-black">
          {product.name}
        </h3>
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-bold text-stone-900 group-hover:text-black">
            ${product.price.toFixed(2)}
          </span>
          {/* OPTIONAL: ADD UNIT_REF IF NEEDED BUT KEEP MINIMAL */}
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
