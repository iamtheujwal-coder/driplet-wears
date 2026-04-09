import { ShoppingCart, User, Search, Heart, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { totalItems } = useCart();
  const location = useLocation();

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'MEN', path: '/shop?cat=men' },
    { name: 'WOMEN', path: '/shop?cat=women' },
    { name: 'KIDS', path: '/shop?cat=kids' },
    { name: 'HOME & LIVING', path: '/shop?cat=home' },
    { name: 'BEAUTY', path: '/shop?cat=beauty' },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-[100] bg-white shadow-sm border-b border-[#eaeaec]">
      <div className="max-w-[1600px] mx-auto px-4 h-20 flex items-center justify-between gap-4">
        
        {/* Logo & Main Nav */}
        <div className="flex items-center gap-8 lg:gap-12 pl-4">
          <Link to="/" className="flex-shrink-0">
             <h1 className="text-[28px] font-extrabold tracking-tight text-[#282c3f]">DRIPLET</h1>
          </Link>

          <nav className="hidden lg:flex items-center gap-6 h-20">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path} 
                className="relative h-full flex items-center px-1 border-b-[4px] border-transparent hover:border-[#ff3f6c] transition-all"
              >
                <span className="text-[14px] font-bold text-[#282c3f] tracking-wide">
                  {link.name}
                </span>
              </Link>
            ))}
          </nav>
        </div>

        {/* Search Bar (Center) */}
        <div className="hidden md:flex flex-1 max-w-[500px] relative">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
            <Search size={18} />
          </div>
          <input 
            type="text" 
            placeholder="Search for products, brands and more" 
            className="w-full bg-[#f5f5f6] border border-transparent focus:bg-white focus:border-[#eaeaec] pl-12 pr-4 py-2.5 rounded-sm text-sm text-[#282c3f] outline-none transition-all"
          />
        </div>

        {/* Actions (Right) */}
        <div className="flex items-center gap-6 pr-4">
          <div className="flex flex-col items-center group cursor-pointer lg:flex hidden">
            <User size={20} className="text-[#282c3f] group-hover:text-[#ff3f6c]" />
            <span className="text-[12px] font-bold text-[#282c3f] mt-1 group-hover:text-[#ff3f6c]">Profile</span>
          </div>

          <Link to="/shop" className="flex flex-col items-center group lg:flex hidden">
            <Heart size={20} className="text-[#282c3f] group-hover:text-[#ff3f6c]" />
            <span className="text-[12px] font-bold text-[#282c3f] mt-1 group-hover:text-[#ff3f6c]">Wishlist</span>
          </Link>

          <Link to="/cart" className="flex flex-col items-center group relative">
            <ShoppingCart size={20} className="text-[#282c3f] group-hover:text-[#ff3f6c]" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-2.5 bg-[#ff3f6c] text-white text-[10px] font-bold w-4.5 h-4.5 flex items-center justify-center rounded-full">
                {totalItems}
              </span>
            )}
            <span className="text-[12px] font-bold text-[#282c3f] mt-1 group-hover:text-[#ff3f6c]">Bag</span>
          </Link>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-1 text-[#282c3f]"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="fixed inset-0 top-20 bg-white z-[90] lg:hidden overflow-y-auto">
          <div className="flex flex-col p-6 gap-6">
            <div className="relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                <Search size={18} />
              </div>
              <input 
                type="text" 
                placeholder="Search..." 
                className="w-full bg-[#f5f5f6] border-none pl-10 pr-4 py-3 rounded-md text-sm outline-none"
              />
            </div>
            
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  to={link.path} 
                  className="text-lg font-bold text-[#282c3f] py-2 border-b border-[#f5f5f6]"
                >
                  {link.name}
                </Link>
              ))}
              <Link to="/login" className="text-lg font-bold text-[#282c3f] py-2 border-b border-[#f5f5f6]">Profile</Link>
              <Link to="/shop" className="text-lg font-bold text-[#282c3f] py-2 border-b border-[#f5f5f6]">Wishlist</Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;r;
