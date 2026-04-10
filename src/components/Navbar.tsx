import { ShoppingBag, User, Search, Heart, Menu, X, Package } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { totalItems } = useCart();
  const { wishlist } = useWishlist();
  const location = useLocation();
  const { user, signOut } = useAuth();

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'MEN', path: '/shop?cat=men' },
    { name: 'WOMEN', path: '/shop?cat=women' },
    { name: 'KIDS', path: '/shop?cat=kids' },
    { name: 'HOME & LIVING', path: '/shop?cat=home' },
    { name: 'BEAUTY', path: '/shop?cat=beauty' },
    { name: 'STUDIO', path: '/blog', isNew: true },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-[100] bg-white h-[60px] md:h-[80px] shadow-sm flex items-center overflow-x-hidden">
      <div className="w-full max-w-[1600px] mx-auto px-4 md:px-10 flex items-center justify-between">
        
        {/* Left: Mobile Toggle & Logo & Direct Categories */}
        <div className="flex items-center gap-4 md:gap-12">
          {/* Mobile Menu Toggle (Left on Mobile) */}
          <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden text-[#282c3f]">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <Link to="/" className="shrink-0">
             <h1 className="text-[20px] md:text-[24px] font-[900] tracking-tighter text-[#282c3f] uppercase transform scale-y-110">DRIPLET</h1>
          </Link>

          <nav className="hidden lg:flex items-center gap-2 h-[80px]">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path} 
                className="relative h-full flex items-center px-4 border-b-4 border-transparent hover:border-[#ff3f6c] group transition-all"
              >
                <span className="text-[14px] font-[700] text-[#282c3f] tracking-tight group-hover:text-[#ff3f6c]">
                  {link.name}
                  {link.isNew && <sup className="text-[#ff3f6c] text-[10px] ml-0.5">NEW</sup>}
                </span>
              </Link>
            ))}
          </nav>
        </div>

        {/* Center: Myntra-Style Search Bar */}
        <div className="hidden md:flex flex-1 max-w-[500px] mx-8 h-[40px] bg-[#f5f5f6] rounded-[4px] items-center px-4 border border-transparent focus-within:bg-white focus-within:border-[#eaeaec] transition-all">
          <Search size={16} className="text-[#696b79]" />
          <input 
            type="text" 
            placeholder="Search for products, brands and more" 
            className="w-full bg-transparent border-none px-3 text-[14px] text-[#282c3f] outline-none placeholder:text-[#696b79]/60"
          />
        </div>

        {/* Right: Icon Actions with Labels (Hidden labels on mobile) */}
        <div className="flex items-center gap-4 md:gap-8">
          <div className="hidden md:flex items-center gap-8">
            {user ? (
              <button onClick={signOut} className="flex flex-col items-center justify-center pt-2 group cursor-pointer">
                <User size={20} className="text-[#ff3f6c] transition-colors" />
                <span className="text-[12px] font-[700] text-[#ff3f6c] mt-1 tracking-tight">Logout</span>
              </button>
            ) : (
              <Link to="/login" className="flex flex-col items-center justify-center pt-2 group">
                <User size={20} className="text-[#282c3f] group-hover:text-[#ff3f6c] transition-colors" />
                <span className="text-[12px] font-[700] text-[#282c3f] mt-1 group-hover:text-[#ff3f6c] transition-colors tracking-tight">Profile</span>
              </Link>
            )}

            {user && (
              <Link to="/tracking" className="flex flex-col items-center justify-center pt-2 group">
                <Package size={20} className="text-[#282c3f] group-hover:text-[#ff3f6c] transition-colors" />
                <span className="text-[12px] font-[700] text-[#282c3f] mt-1 group-hover:text-[#ff3f6c] transition-colors tracking-tight">Orders</span>
              </Link>
            )}
          </div>

          <Link to="/shop" className="md:hidden flex flex-col items-center justify-center pt-1 md:pt-2 group relative">
            <Search size={20} className="text-[#282c3f] group-hover:text-[#ff3f6c] transition-colors" />
            <span className="hidden md:block text-[12px] font-[700] text-[#282c3f] mt-1 group-hover:text-[#ff3f6c] transition-colors tracking-tight">Search</span>
          </Link>

          <Link to="/wishlist" className="flex flex-col items-center justify-center pt-1 md:pt-2 group relative">
            <Heart size={20} className="text-[#282c3f] group-hover:text-[#ff3f6c] transition-colors" />
            {wishlist.length > 0 && (
              <span className="absolute top-0 right-[-6px] md:top-1 md:right-0 bg-[#ff3f6c] text-white text-[10px] font-bold min-w-[16px] h-[16px] rounded-full flex items-center justify-center px-1">
                {wishlist.length}
              </span>
            )}
            <span className="hidden md:block text-[12px] font-[700] text-[#282c3f] mt-1 group-hover:text-[#ff3f6c] transition-colors tracking-tight">Wishlist</span>
          </Link>

          <Link to="/cart" className="flex flex-col items-center justify-center pt-1 md:pt-2 group relative">
            <ShoppingBag size={20} className="text-[#282c3f] group-hover:text-[#ff3f6c] transition-colors" />
            {totalItems > 0 && (
              <span className="absolute top-0 right-[-6px] md:top-1 md:right-0 bg-[#ff3f6c] text-white text-[10px] font-bold min-w-[16px] h-[16px] rounded-full flex items-center justify-center px-1">
                {totalItems}
              </span>
            )}
            <span className="hidden md:block text-[12px] font-[700] text-[#282c3f] mt-1 group-hover:text-[#ff3f6c] transition-colors tracking-tight">Bag</span>
          </Link>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="fixed inset-0 top-[60px] bg-white z-[90] lg:hidden flex flex-col p-6 animate-fade-in shadow-xl h-screen">
           <div className="flex flex-col gap-6">
              {navLinks.map(link => (
                <Link key={link.name} to={link.path} className="text-[18px] font-bold text-[#282c3f] border-b border-[#f5f5f6] pb-4">
                  {link.name}
                </Link>
              ))}
              <Link to="/wishlist" className="text-[18px] font-bold text-[#282c3f] border-b border-[#f5f5f6] pb-4">My Wishlist</Link>
              {user && <Link to="/tracking" className="text-[18px] font-bold text-[#282c3f] border-b border-[#f5f5f6] pb-4">My Orders</Link>}
              {user ? (
                 <button onClick={signOut} className="text-[18px] font-bold text-[#ff3f6c] border-b border-[#f5f5f6] pb-4 text-left">Logout</button>
              ) : (
                 <Link to="/login" className="text-[18px] font-bold text-[#282c3f] border-b border-[#f5f5f6] pb-4">My Profile</Link>
              )}
           </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
