import { Instagram, Twitter, Facebook, ArrowRight, Zap, Shield, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-[var(--noir-bg)] border-t border-zinc-900 pt-32 pb-12 overflow-hidden relative">
      <div className="container relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-32">
          {/* Brand & Manifesto */}
          <div className="md:col-span-5 space-y-10">
            <Link to="/" className="flex items-center gap-4 group">
              <div className="w-10 h-10 flex items-center justify-center border-2 border-white group-hover:border-[var(--noir-primary)] transition-colors duration-500">
                  <span className="text-xs font-black italic">D_</span>
              </div>
              <span className="text-3xl font-black tracking-[-0.1em] uppercase italic">
                DRIPLET
              </span>
            </Link>
            <p className="text-[10px] text-zinc-500 font-bold tracking-[0.2em] uppercase max-w-sm leading-loose italic">
              ENGINEERED_FOR_THE_SYNDICATE. DRIPLET_REDEFINES_STREET_UTILITY_THROUGH_HIGH_FIDELITY_TEXTILES_AND_NEON_INDUSTRIAL_AESTHETICS.
            </p>
            <div className="flex gap-8">
              {[
                { icon: <Instagram size={18} />, label: "IG" },
                { icon: <Twitter size={18} />, label: "TW" },
                { icon: <Facebook size={18} />, label: "FB" }
              ].map((s, i) => (
                <a key={i} href="#" className="flex items-center gap-3 group">
                   <div className="text-zinc-700 group-hover:text-[var(--noir-primary)] transition-colors">{s.icon}</div>
                   <span className="text-[8px] font-black tracking-widest text-zinc-800 group-hover:text-white transition-colors">{s.label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Matrix */}
          <div className="md:col-span-3 grid grid-cols-2 lg:grid-cols-1 gap-12">
            <div>
              <div className="flex items-center gap-3 mb-8">
                  <Globe size={14} className="text-[var(--noir-secondary)]" />
                  <h4 className="text-[9px] font-black uppercase tracking-[0.5em] text-white">DIRECTORY</h4>
              </div>
              <ul className="space-y-4">
                {['CATALOG', 'MANIFESTO', 'LOGS', 'UPLINK', 'SUPPORT'].map(link => (
                   <li key={link}>
                      <Link to={`/${link.toLowerCase()}`} className="text-[9px] font-black tracking-[0.3em] text-zinc-600 hover:text-[var(--noir-primary)] transition-all italic flex items-center gap-2 group">
                         <div className="w-1 h-[1px] bg-zinc-800 group-hover:w-3 group-hover:bg-[var(--noir-primary)] transition-all"></div>
                         {link}
                      </Link>
                   </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Newsletter Uplink */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-3 mb-8">
                <Shield size={14} className="text-[var(--noir-primary)]" />
                <h4 className="text-[9px] font-black uppercase tracking-[0.5em] text-white">SECURITY_UPDATES</h4>
            </div>
            <p className="text-[9px] text-zinc-500 font-bold tracking-[0.2em] uppercase mb-8 leading-relaxed max-w-xs italic">
                JOIN_THE_LIST_FOR_ENCRYPTED_DROPS_AND_V.01_ASSET_ALERTS. 
            </p>
            <div className="flex items-center border-b border-zinc-900 pb-4 group focus-within:border-[var(--noir-primary)] transition-all">
              <input 
                type="email" 
                placeholder="ENTER_OPERATOR_EMAIL" 
                className="bg-transparent border-none text-[10px] font-black tracking-[0.3em] text-white uppercase w-full focus:outline-none placeholder:text-zinc-800"
              />
              <button className="text-zinc-700 hover:text-[var(--noir-primary)] hover:scale-125 transition-all">
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Binary Footer Details */}
        <div className="border-t border-zinc-900 pt-12 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-6">
             <div className="p-2 border border-zinc-900">
                <Zap size={14} className="text-[var(--noir-secondary)] animate-pulse" />
             </div>
             <p className="text-[8px] font-bold tracking-[0.3em] text-zinc-700">© 2k26 DRIPLET_SYNDICATE. ALL_RIGHTS_RESERVED.</p>
          </div>
          <div className="flex gap-10">
            {['PRIVACY_GATE', 'PROTOCOLS', 'ENCRYPTION'].map(legal => (
               <a key={legal} href="#" className="text-[8px] font-bold tracking-[0.4em] text-zinc-700 hover:text-zinc-400 transition-colors uppercase italic">{legal}</a>
            ))}
          </div>
        </div>
      </div>
      
      {/* Absolute Ambient Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15vw] font-black text-white/1 select-none pointer-events-none uppercase tracking-tighter leading-none italic">
         SYNDICATE
      </div>
    </footer>
  );
};

export default Footer;
