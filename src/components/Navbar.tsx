import { ShoppingCart, X, User, Search, Menu, Heart } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { totalItems } = useCart();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const categories = [
    { name: 'CLEARANCE', path: '/shop?cat=clearance', badge: 'HOT' },
    { name: 'EYEWEAR', path: '/shop?cat=eyewear' },
    { name: 'HEADWEAR', path: '/shop?cat=headwear' },
    { name: 'CLOTHING', path: '/shop?cat=clothing' },
    { name: 'ACCESSORIES', path: '/shop?cat=accessories' },
    { name: 'ABOUT US', path: '/about' },
  ];

  const marqueeText = "NEW_COLLECTION_LIVE // FREE_SHIPPING_ON_ORDERS_OVER_$100 // THE_DRIPLET_SYNDICATE_OFFICIALLY_OPEN // URBAN_STREETWEAR_LOGISTICS_ACTIVE";

  return (
    <>
      {/* TOP_MARQUEE */}
      <div className="fixed top-0 left-0 w-full z-[60] marquee-container border-b border-black/5">
        <div className="marquee-content py-1.5">
          {[...Array(10)].map((_, i) => (
            <span key={i} className="mono text-[10px] font-bold text-white px-8">
              {marqueeText}
            </span>
          ))}
        </div>
      </div>

      <nav className={`fixed top-8 left-0 w-full z-50 transition-all duration-500 bg-white border-b border-black/5 ${scrolled ? 'py-2 shadow-sm' : 'py-4'}`}>
        <div className="container-wide">
          {/* PRIMARY_NAV: LOGO | SEARCH | UTILITIES */}
          <div className="flex justify-between items-center gap-8 mb-4">
            {/* LOGO */}
            <Link to="/" className="flex-shrink-0">
              <h1 className="text-3xl font-black tracking-[-0.06em] leading-none uppercase">
                DRIPLET
              </h1>
            </Link>

            {/* SEARCH_BAR */}
            <div className="flex-1 max-w-xl relative hidden md:block">
              <input 
                type="text" 
                placeholder="SEARCH FOR PRODUCTS"
                className="w-full bg-[#f6f6f6] border-none py-3 px-6 text-[11px] font-bold tracking-wider rounded-sm focus:ring-1 focus:ring-black outline-none placeholder:text-stone-400"
              />
              <button className="absolute right-4 top-1/2 -translate-y-1/2 text-stone-400 hover:text-black">
                <Search size={16} strokeWidth={3} />
              </button>
            </div>

            {/* UTILITIES */}
            <div className="flex items-center gap-2 sm:gap-6">
              <Link to="/login" className="hover:scale-110 transition-transform p-2">
                <User size={20} strokeWidth={2} />
              </Link>
              <button className="hover:scale-110 transition-transform p-2">
                <Heart size={20} strokeWidth={2} />
              </button>
              <Link to="/cart" className="relative flex items-center hover:scale-110 transition-transform p-2 group/cart">
                <ShoppingCart size={20} strokeWidth={2} />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-0.5 bg-[#ff0000] text-white text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </Link>
              <button 
                onClick={() => setIsOpen(true)}
                className="md:hidden p-2"
              >
                <Menu size={24} strokeWidth={2} />
              </button>
            </div>
          </div>

          {/* SECONDARY_NAV: CATEGORY_RAIL */}
          <div className="hidden md:flex justify-center items-center gap-8 border-t border-black/[0.03] pt-4">
            {categories.map((cat) => (
              <Link 
                key={cat.name}
                to={cat.path}
                className="group relative mono text-[10px] font-black tracking-[0.1em] text-stone-500 hover:text-black transition-colors"
              >
                {cat.name}
                {cat.badge && (
                  <span className="absolute -top-3 -right-6 bg-[#ff0000] text-white text-[7px] font-black px-1.5 py-0.5 rounded-full scale-75">
                    {cat.badge}
                  </span>
                )}
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-black transition-all group-hover:w-full" />
              </Link>
            ))}
          </div>
        </div>
      </nav>

      {/* OVERLAY_SYSTEM_MENU */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100]"
            />
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed top-0 left-0 w-full max-w-sm h-screen bg-white z-[110] p-8 flex flex-col shadow-2xl"
            >
              <div className="flex justify-between items-center mb-12 border-b border-black/5 pb-8">
                 <span className="mono font-bold text-xs">DRI_SYS_V1.1_LAUNCH</span>
                 <button onClick={() => setIsOpen(false)} className="hover:rotate-90 transition-transform p-2">
                    <X size={24} strokeWidth={2.5} />
                 </button>
              </div>

              <div className="flex flex-col gap-6">
                {categories.map((link, i) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link 
                      to={link.path} 
                      onClick={() => setIsOpen(false)}
                      className={`text-3xl font-black transition-all hover:pl-4 uppercase ${location.pathname === link.path ? 'text-black' : 'text-stone-300 hover:text-black'}`}
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                ))}
              </div>

              <div className="mt-auto border-t border-black/5 pt-12 space-y-8">
                 <div className="space-y-4">
                    <span className="mono text-[10px] text-stone-400 font-bold block mb-4">UPLINK_SECURE</span>
                    <p className="text-sm font-bold underline cursor-pointer">SYSTEM@DRIPLET.COM</p>
                 </div>
                 <div className="flex gap-8 mono text-[10px] font-bold">
                    <span className="hover:underline cursor-pointer">IG</span>
                    <span className="hover:underline cursor-pointer">TW</span>
                    <span className="hover:underline cursor-pointer">DC</span>
                 </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
