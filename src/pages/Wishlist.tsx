import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { X, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

const Wishlist = () => {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  return (
    <div className="min-h-screen bg-white pt-24 pb-20">
      <div className="max-w-[1200px] mx-auto px-4">
        
        <div className="py-8">
           <h1 className="text-[18px] font-bold text-[#282c3f]">
              My Wishlist <span className="font-normal text-[#696b79] ml-2">{wishlist.length} Items</span>
           </h1>
        </div>

        {wishlist.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {wishlist.map((item) => (
              <div key={item.id} className="border border-[#eaeaec] rounded-sm group relative flex flex-col">
                {/* Remove button */}
                <button 
                  onClick={() => removeFromWishlist(item.id)}
                  className="absolute top-2 right-2 z-10 w-6 h-6 bg-white/80 rounded-full flex items-center justify-center text-[#696b79] hover:bg-white hover:text-[#282c3f] transition-all"
                >
                  <X size={16} />
                </button>

                <Link to={`/product/${item.id}`} className="block aspect-[3/4] overflow-hidden">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </Link>

                <div className="p-3 flex flex-col flex-1">
                  <h3 className="text-[14px] text-[#282c3f] truncate mb-1">{item.name}</h3>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-[14px] font-bold text-[#282c3f]">₹{item.price}</span>
                    <span className="text-[12px] text-[#696b79] line-through">₹{Math.floor(item.price * 1.5)}</span>
                  </div>
                  
                  <button 
                    onClick={() => {
                      addToCart({ ...item, quantity: 1, size: 'M' });
                      removeFromWishlist(item.id);
                    }}
                    className="mt-auto w-full border-t border-[#eaeaec] pt-3 text-[14px] font-bold text-[#ff3f6c] uppercase tracking-wider hover:bg-[#ff3f6c] hover:text-white transition-all py-2"
                  >
                    Move to Bag
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-20 flex flex-col items-center text-center space-y-6">
            <div className="text-[#d4d5d9]">
               <ShoppingBag size={80} strokeWidth={1} />
            </div>
            <div className="space-y-2">
               <h2 className="text-[20px] font-bold text-[#282c3f]">YOUR WISHLIST IS EMPTY</h2>
               <p className="text-[#696b79] max-w-xs mx-auto">
                 Add items that you like to your wishlist. Review them anytime and easily move them to the bag.
               </p>
            </div>
            <Link 
              to="/shop" 
              className="px-12 py-4 border border-[#282c3f] text-[#282c3f] font-bold text-sm tracking-widest uppercase hover:bg-slate-50 transition-all rounded-sm"
            >
              Continue Shopping
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;
