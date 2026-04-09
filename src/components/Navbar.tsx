import { ShoppingCart, User, Search, Menu, X, ArrowRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { totalItems } = useCart();
  const location = useLocation();

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Shop All', path: '/shop' },
    { name: 'Clothing', path: '/shop?cat=clothing' },
    { name: 'Accessories', path: '/shop?cat=accessories' },
    { name: 'About Us', path: '/about' },
  ];

  return (
    <>
      {/* Premium Top Bar */}
      <div className="bg-slate-900 overflow-hidden relative z-[70]">
         <div className="flex whitespace-nowrap animate-marquee py-2.5">
            {[1, 2, 3].map(i => (
              <div key={i} className="flex gap-20 items-center px-10">
                 <span className="text-[10px] font-black text-white uppercase tracking-[0.4em] whitespace-nowrap">Free Shipping over ₹1999</span>
                 <span className="text-[10px] font-black text-[var(--accent)] uppercase tracking-[0.4em] whitespace-nowrap">New Drops Live</span>
                 <span className="text-[10px] font-black text-white uppercase tracking-[0.4em] whitespace-nowrap">Join Driplet Circle for 15% Off</span>
              </div>
            ))}
         </div>
      </div>

      <nav 
        className={`fixed top-12 left-0 w-full z-[60] transition-all duration-500 px-6 ${
          scrolled ? 'top-4' : 'top-10 md:top-12'
        }`}
      >
        <div className={`container-wide glass rounded-[2rem] px-8 py-5 flex items-center justify-between shadow-premium border border-white/40 transition-all duration-500 ${
          scrolled ? 'py-4 shadow-2xl' : 'py-6'
        }`}>
          
          {/* Mobile Menu Button */}
          <div className="lg:hidden flex-1">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 -ml-2 text-slate-900 transition-transform active:scale-95"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Nav Links (Left) */}
          <div className="hidden lg:flex flex-1 items-center gap-10">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path} 
                className="relative group py-1"
              >
                <span className="text-xs font-black uppercase tracking-[0.2em] text-slate-900 group-hover:text-[var(--accent)] transition-colors">
                  {link.name}
                </span>
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[var(--accent)] transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </div>

          {/* Logo (Center) */}
          <Link to="/" className="flex-shrink-0 flex flex-col items-center group relative px-8">
            <h1 className="text-3xl md:text-4xl font-black tracking-ultra-tight uppercase text-slate-900 transition-all duration-500 group-hover:tracking-tighter">
              DRIPLET
            </h1>
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-8 h-1 bg-[var(--accent)] rounded-full opacity-0 group-hover:opacity-100 transition-all translate-y-1 group-hover:translate-y-0" />
          </Link>

          {/* Actions (Right) */}
          <div className="flex-1 flex items-center justify-end gap-6 md:gap-8">
            <button className="text-slate-900 hover:text-indigo-700 transition-all hover:scale-110 hidden sm:block">
               <Search size={20} />
            </button>
            <Link to="/login" className="text-slate-900 hover:text-indigo-700 transition-all hover:scale-110 hidden sm:block">
              <User size={20} />
            </Link>
            <Link to="/cart" className="relative text-slate-900 hover:text-[var(--accent)] transition-all hover:scale-110 flex items-center gap-2">
              <ShoppingCart size={22} />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-[var(--accent)] text-white text-[9px] font-black w-4.5 h-4.5 flex items-center justify-center rounded-full shadow-lg border-2 border-white">
                  {totalItems}
                </span>
              )}
            </Link>
          </div>
        </div>
      </nav>

      {/* Mobile Sidebar Navigation */}
      <div 
        className={`fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[80] lg:hidden transition-all duration-500 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsOpen(false)}
      >
        <div 
          className={`absolute top-0 left-0 h-full w-[85%] max-w-sm bg-white shadow-2xl transition-transform duration-500 ease-premium ${
            isOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
          onClick={e => e.stopPropagation()}
        >
          <div className="p-8 h-full flex flex-col">
            <div className="flex items-center justify-between mb-16">
               <h2 className="text-3xl font-black tracking-ultra-tight">DRIPLET</h2>
               <button onClick={() => setIsOpen(false)} className="p-2 text-slate-400 hover:text-slate-900">
                  <X size={28} />
               </button>
            </div>
            
            <div className="flex flex-col gap-8 flex-1">
              {navLinks.map((link, i) => (
                <Link 
                  key={link.name} 
                  to={link.path} 
                  className="group flex items-center justify-between py-2"
                >
                  <span className="text-3xl font-black tracking-tighter text-slate-900 group-hover:text-indigo-700 transition-colors">
                    {link.name}
                  </span>
                  <ArrowRight size={24} className="opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all text-indigo-700" />
                </Link>
              ))}
            </div>

            <div className="pt-8 border-t border-slate-100 grid grid-cols-2 gap-4">
              <Link to="/login" className="btn-secondary py-4 rounded-2xl flex items-center justify-center gap-2">
                 <User size={18} /> Account
              </Link>
              <Link to="/cart" className="btn-primary py-4 rounded-2xl flex items-center justify-center gap-2">
                 <ShoppingCart size={18} /> Cart
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
