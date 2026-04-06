import { motion } from 'framer-motion';
import { Truck, ShieldCheck, Zap, Headphones, ArrowRight, Activity, Terminal } from 'lucide-react';
import { Link } from 'react-router-dom';

const Services = () => {
  const services = [
    {
      icon: <Truck size={28} />,
      title: "GLOBAL_LOGISTICS",
      label: "LOG_01",
      link: "/tracking",
      desc: "Expedited shipping optimized for urban delivery. Real-time encrypted tracking from warehouse to door."
    },
    {
      icon: <ShieldCheck size={28} />,
      title: "ASSET_PROTECTION",
      label: "LOG_02",
      link: "/services",
      desc: "A frictionless 30-day return flow. No questions asked for unworn pieces in original vacuum-sealed state."
    },
    {
      icon: <Zap size={28} />,
      title: "PRIORITY_DROPS",
      label: "LOG_03",
      link: "/shop",
      desc: "Early access protocols for Syndicate members. Bypass waitlists for limited architectural silhouettes."
    },
    {
      icon: <Headphones size={28} />,
      title: "SYSTEM_CONCIERGE",
      label: "LOG_04",
      link: "/contact",
      desc: "24/7 technical assistance for styling, sizing, and order status updates via encrypted channels."
    }
  ];

  return (
    <div className="min-h-screen bg-[var(--noir-bg)] pt-32 pb-24">
      <div className="container">
        {/* Header Section - Terminal Editorial */}
        <div className="relative mb-32 overflow-hidden py-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <span className="text-[var(--noir-secondary)] font-bold tracking-[0.5em] text-[10px] mb-6 block uppercase flex items-center gap-3">
               <div className="w-1.5 h-1.5 bg-[var(--noir-secondary)]"></div> OPERATIONAL_PROTOCOLS
            </span>
            <h1 className="text-7xl md:text-9xl font-black tracking-tighter uppercase leading-none italic text-transparent stroke-noir">
               SYSTEM: <span className="text-[var(--noir-on-surface)] not-italic underline decoration-[var(--noir-primary)] decoration-4 underline-offset-8">SUPPORT.</span>
            </h1>
          </motion.div>
          
          <div className="absolute right-0 bottom-0 text-[10px] font-black uppercase tracking-[0.4em] opacity-10 hidden lg:block">
            STREETWEAR_OPERATIONS_V.01 // SYSTEM_V.01
          </div>
        </div>

        {/* Services Grid - Technical Layout */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-48">
          {services.map((service, i) => (
            <Link 
              to={service.link}
              key={i}
              className="glass-card p-12 group hover:translate-y--2 transition-all duration-500 relative overflow-hidden block"
            >
              <div className="relative z-10">
                <div className="w-20 h-20 rounded-sm bg-[var(--noir-surface)] border border-[var(--glass-border)] flex items-center justify-center text-[var(--noir-primary)] mb-10 transition-all duration-500 group-hover:scale-110 group-hover:bg-[var(--noir-primary)] group-hover:text-white group-hover:rotate-6">
                  {service.icon}
                </div>
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <span className="text-[9px] font-black tracking-[0.3em] text-[var(--noir-secondary)] uppercase">{service.label}</span>
                    <div className="h-[1px] w-12 bg-zinc-800"></div>
                  </div>
                  <h3 className="text-3xl font-black tracking-tighter uppercase italic group-hover:text-[var(--noir-on-surface)] transition-all">
                    {service.title}.
                  </h3>
                  <p className="text-[10px] text-zinc-500 font-bold tracking-[0.2em] uppercase leading-loose opacity-70 group-hover:opacity-100 transition-all italic max-w-sm">
                    {service.desc}
                  </p>
                </div>
              </div>
              
              {/* Decorative Background Text */}
              <div className="absolute -right-8 -bottom-8 text-8xl font-black text-white/2 uppercase italic tracking-tighter -z-0 select-none group-hover:text-white/5 transition-all">
                0{i+1}
              </div>
              
              <div className="absolute top-8 right-8 w-2 h-2 rounded-full bg-zinc-900 group-hover:bg-[var(--noir-primary)] transition-all animate-pulse"></div>
            </Link>
          ))}
        </section>


        {/* Support & Verification - Two Column */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
            {/* Support Callout */}
            <motion.section 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-card p-16 space-y-12 relative overflow-hidden group"
            >
              <div className="relative z-10 space-y-8">
                 <div className="flex items-center gap-4">
                    <Terminal size={18} className="text-[var(--noir-primary)]" />
                    <span className="text-[9px] font-black tracking-[0.5em] text-zinc-500 uppercase">DIRECT_COMMAND_LINE</span>
                 </div>
                 <h2 className="text-5xl font-black tracking-tighter uppercase mb-2 leading-none italic">Need <br /> <span className="text-[var(--noir-primary)] not-italic">Assistance?</span></h2>
                 <p className="text-[10px] text-zinc-400 font-bold tracking-[0.3em] uppercase leading-relaxed max-w-md italic">
                    OUR_SENSORS_ADVISE_CONNECTION_TO_THE_MAINFRAME. OPEN_A_SYSTEM_TICKET_FOR_IMMEDIATE_INTERVENTION.
                 </p>
                 <div className="pt-8">
                    <button className="btn-primary group flex items-center gap-4 relative overflow-hidden">
                        <span className="relative z-10">OPEN_TICKET // PROTOCOL</span>
                        <ArrowRight size={20} className="relative z-10 group-hover:translate-x-2 transition-transform" />
                        <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                    </button>
                 </div>
              </div>
              
              {/* Ambient Glow */}
              <div className="absolute -right-20 -top-20 w-64 h-64 bg-[var(--noir-primary)]/5 blur-[100px] -z-10 group-hover:bg-[var(--noir-primary)]/10 transition-all duration-1000"></div>
            </motion.section>

            {/* Verification Protocol */}
            <motion.section 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-card p-16 space-y-12 bg-white/2"
            >
              <div className="space-y-8">
                 <div className="flex items-center gap-4">
                    <Activity size={18} className="text-[var(--noir-secondary)]" />
                    <span className="text-[9px] font-black tracking-[0.5em] text-zinc-500 uppercase">AUTHENTICITY_VERIFICATION</span>
                 </div>
                 <h2 className="text-5xl font-black tracking-tighter uppercase mb-2 leading-none italic">System <br /> <span className="text-[var(--noir-secondary)] not-italic">Genuine.</span></h2>
                 <p className="text-[10px] text-zinc-400 font-bold tracking-[0.3em] uppercase leading-relaxed max-w-md italic">
                    EVERY_ASSET_SHIPS_WITH_AN_NFC_INTEGRATED_AUTHENTICATION_TAG. VERIFY_ORIGIN_AND_OWNERSHIP_VIA_THE_DRIPLET_MOBILE_NODE.
                 </p>
                 
                 <div className="pt-8 grid grid-cols-2 gap-8 border-t border-zinc-900">
                    <div className="space-y-2">
                        <div className="text-lg font-black text-white italic">100%</div>
                        <div className="text-[8px] font-black text-zinc-600 tracking-widest uppercase">REALWARE_RATING</div>
                    </div>
                    <div className="space-y-2">
                        <div className="text-lg font-black text-white italic">E2E</div>
                        <div className="text-[8px] font-black text-zinc-600 tracking-widest uppercase">ENCRYPTED_ID</div>
                    </div>
                 </div>
              </div>
            </motion.section>
        </div>

        {/* Global Network Protocol */}
        <div className="mt-48 py-24 text-center border-t border-zinc-900">
             <div className="flex justify-center gap-24 grayscale opacity-20 hover:opacity-100 hover:grayscale-0 transition-all duration-1000">
                {['DHL_GLOBAL', 'FEDEX_PRIORITY', 'STRIPE_SECURE', 'BTC_NODE'].map(p => (
                    <span key={p} className="text-[9px] font-black tracking-[0.6em] italic uppercase">{p}</span>
                ))}
             </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
