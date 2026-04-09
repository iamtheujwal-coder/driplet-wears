import { Instagram, Twitter, Facebook, ArrowRight, ShieldCheck, Truck, Globe, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 pt-32 pb-12 overflow-hidden relative">
      <div className="container px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-16 mb-24">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-8">
            <Link to="/" className="inline-block group">
              <h2 className="text-3xl font-black tracking-tighter uppercase text-slate-900 group-hover:text-[var(--accent)] transition-colors">
                DRIPLET
              </h2>
            </Link>
            
            <p className="text-slate-500 font-medium text-lg leading-relaxed max-w-sm">
                Premium streetwear essentials designed for modern urban living. Quality, sustainability, and style in every thread.
            </p>
            
            <div className="flex gap-4 pt-4">
              {[
                { icon: <Instagram size={20} />, label: "Instagram" },
                { icon: <Twitter size={20} />, label: "Twitter" },
                { icon: <Facebook size={20} />, label: "Facebook" }
              ].map((s, i) => (
                <a key={i} href="#" className="w-11 h-11 flex items-center justify-center rounded-xl bg-white border border-slate-200 text-slate-600 hover:bg-[var(--accent)] hover:text-white hover:border-[var(--accent)] transition-all shadow-sm">
                   {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Sitemaps */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-widest text-slate-900 mb-8 flex items-center gap-2">
                Company
            </h4>
            <ul className="space-y-4">
              {['About Us', 'Contact', 'Careers', 'Store Locator'].map(item => (
                 <li key={item}>
                    <Link to="#" className="text-sm font-bold text-slate-500 hover:text-[var(--accent)] transition-all">
                       {item}
                    </Link>
                 </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-black uppercase tracking-widest text-slate-900 mb-8">
                Support
            </h4>
            <ul className="space-y-4">
              {['Shipping Info', 'Returns & Exchanges', 'Privacy Policy', 'Terms of Service'].map(item => (
                 <li key={item}>
                    <Link to="#" className="text-sm font-bold text-slate-500 hover:text-indigo-700 transition-all">
                       {item}
                    </Link>
                 </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-8 lg:col-span-1 xl:col-span-1">
             <h4 className="text-xs font-black uppercase tracking-widest text-slate-900 mb-8">Newsletter</h4>
             <p className="text-sm font-medium text-slate-500 leading-relaxed mb-6">
                Join our community and get 15% off your first order.
             </p>
             <div className="flex bg-white border border-slate-200 rounded-2xl p-1.5 focus-within:ring-4 focus-within:ring-indigo-600/10 transition-all">
                <input 
                    type="email" 
                    placeholder="Your email" 
                    className="bg-transparent border-none text-sm font-bold text-slate-900 w-full focus:outline-none px-4"
                />
                <button className="w-10 h-10 flex items-center justify-center bg-[var(--accent)] text-white hover:bg-indigo-700 transition-all rounded-xl shadow-lg shadow-indigo-100">
                    <ArrowRight size={18} />
                </button>
             </div>
          </div>
        </div>

        {/* trust markers */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 py-12 border-y border-slate-200 mb-12">
             <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-[var(--accent)] shadow-sm ring-1 ring-slate-100">
                    <Truck size={22} />
                </div>
                <div>
                   <p className="text-sm font-black text-slate-900">Fast Delivery</p>
                   <p className="text-xs font-bold text-slate-400">Doorstep shipping in 3-5 days</p>
                </div>
             </div>
             
             <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-[var(--accent)] shadow-sm ring-1 ring-slate-100">
                    <ShieldCheck size={22} />
                </div>
                <div>
                   <p className="text-sm font-black text-slate-900">Secure Payment</p>
                   <p className="text-xs font-bold text-slate-400">100% encrypted transactions</p>
                </div>
             </div>

             <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-[var(--accent)] shadow-sm ring-1 ring-slate-100">
                    <Globe size={22} />
                </div>
                <div>
                   <p className="text-sm font-black text-slate-900">Global Sourcing</p>
                   <p className="text-xs font-bold text-slate-400">Ethically crafted materials</p>
                </div>
             </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
           <p className="text-sm font-bold text-slate-400">
              © 2026 Driplet Wears. Developed & Curated by <span className="text-indigo-700">iamtheujwal-coder</span>.
           </p>
           
           <div className="flex gap-8 text-[10px] font-black uppercase tracking-widest text-slate-300">
              <Link to="/privacy" className="hover:text-indigo-700 transition-colors">Privacy</Link>
              <Link to="/terms" className="hover:text-indigo-700 transition-colors">Terms</Link>
              <Link to="/cookies" className="hover:text-indigo-700 transition-colors">Cookies</Link>
           </div>
        </div>
      </div>

      {/* Subtle Background Watermark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[40vw] font-black text-slate-900 select-none pointer-events-none opacity-[0.02] tracking-tighter uppercase leading-none">
         DRIPLET
      </div>
    </footer>
  );
};

export default Footer;
