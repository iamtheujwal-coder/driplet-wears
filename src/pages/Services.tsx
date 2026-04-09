import { motion } from 'framer-motion';
import { Truck, ShieldCheck, Sparkles, Headphones, ArrowRight, CheckCircle2, Globe, CreditCard } from 'lucide-react';
import { Link } from 'react-router-dom';

const Services = () => {
  const services = [
    {
      icon: <Truck size={28} />,
      title: "Expedited Shipping",
      label: "Logistics",
      link: "/tracking",
      desc: "Fast, reliable delivery across the globe. Track your order in real-time from our warehouse to your doorstep."
    },
    {
      icon: <ShieldCheck size={28} />,
      title: "Easy Returns",
      label: "Protection",
      link: "/contact",
      desc: "Stress-free 30-day returns. If it doesn't fit or you've changed your mind, we've got you covered."
    },
    {
      icon: <Sparkles size={28} />,
      title: "Exclusive Access",
      label: "Membership",
      link: "/shop",
      desc: "Join our community for early access to new drops, limited edition releases, and special member-only events."
    },
    {
      icon: <Headphones size={28} />,
      title: "24/7 Support",
      label: "Concierge",
      link: "/contact",
      desc: "Our dedicated support team is available around the clock to help with sizing, styling, and order inquiries."
    }
  ];

  return (
    <div className="min-h-screen bg-white pt-32 pb-32">
      <div className="container px-6">
        {/* Services Header */}
        <div className="mb-24 border-b border-slate-100 pb-16">
           <motion.div
             initial={{ opacity: 0, y: 30 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.8 }}
             className="max-w-2xl"
           >
             <div className="flex items-center gap-4 mb-6">
                <span className="text-[10px] font-black tracking-[0.4em] text-indigo-700 uppercase">Our Services</span>
             </div>
             <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-slate-900 leading-[0.9]">
               Seamless <br /><span className="text-indigo-700 italic">Experience.</span>
             </h1>
             <p className="mt-8 text-lg font-medium text-slate-500 leading-relaxed">
                We're committed to providing the best shopping experience, from discovery to delivery.
             </p>
           </motion.div>
        </div>

        {/* Services Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-48">
          {services.map((service, i) => (
            <Link 
              to={service.link}
              key={i}
              className="group p-12 bg-slate-50 border border-slate-100 rounded-[2.5rem] hover:bg-white hover:border- param($m) $m.Value -replace 'blue-', 'indigo-'  hover:shadow-2xl hover:shadow- param($m) $m.Value -replace 'blue-', 'indigo-'  transition-all duration-500 relative overflow-hidden block"
            >
              <div className="relative z-10">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-slate-900 shadow-sm border border-slate-100 mb-10 group-hover:bg-indigo-700 group-hover:text-white group-hover:scale-110 transition-all duration-500">
                  {service.icon}
                </div>
                <div className="space-y-4">
                  <span className="text-[10px] font-black tracking-[0.3em] text-indigo-700 uppercase">{service.label}</span>
                  <h3 className="text-3xl font-black tracking-tight text-slate-900">
                    {service.title}
                  </h3>
                  <p className="text-slate-500 font-medium leading-relaxed max-w-sm">
                    {service.desc}
                  </p>
                </div>
              </div>
              
              <div className="absolute right-12 bottom-12 opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 transition-all">
                  <ArrowRight size={24} className="text-indigo-700" />
              </div>
            </Link>
          ))}
        </section>


        {/* Support & Verification Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
            {/* Support Callout */}
            <motion.section 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-16 rounded-[3rem] bg-slate-900 text-white relative overflow-hidden group shadow-2xl shadow-slate-300"
            >
              <div className="relative z-10 space-y-10">
                 <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center text-indigo-600">
                    <Headphones size={24} />
                 </div>
                 <h2 className="text-5xl font-black tracking-tight leading-none">Need <br /><span className="text-indigo-600 italic">Support?</span></h2>
                 <p className="text-lg font-medium text-slate-400 max-w-md">
                   Our customer experience team is ready to assist you with any questions about products or existing orders.
                 </p>
                 <div className="pt-4">
                    <Link to="/contact" className="inline-flex items-center gap-4 bg-white text-slate-900 px-10 py-5 rounded-2xl font-black text-sm tracking-widest uppercase hover:bg-indigo-700 hover:text-white transition-all shadow-xl">
                        Contact Support <ArrowRight size={20} />
                    </Link>
                 </div>
              </div>
              <div className="absolute -bottom-10 -right-10 text-[20vw] font-black text-white select-none pointer-events-none opacity-[0.03] tracking-tighter uppercase leading-none">HELP</div>
            </motion.section>

            {/* Authenticity Section */}
            <motion.section 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-16 rounded-[3rem] border border-slate-200 bg-white shadow-xl shadow-slate-100 flex flex-col justify-between"
            >
              <div className="space-y-10">
                 <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-slate-900 ring-1 ring-slate-100 shadow-sm">
                    <CheckCircle2 size={24} />
                 </div>
                 <h2 className="text-5xl font-black tracking-tight text-slate-900 leading-none">Guaranteed <br /><span className="text-slate-300">Authentic.</span></h2>
                 <p className="text-lg font-medium text-slate-500 max-w-md">
                   Every item we ship includes a unique serial number and digital certificate to guarantee origin and quality.
                 </p>
                 
                 <div className="pt-8 grid grid-cols-2 gap-8 border-t border-slate-100">
                    <div className="space-y-2">
                        <div className="text-3xl font-black text-slate-900 italic">100%</div>
                        <div className="text-[10px] font-black text-slate-400 tracking-widest uppercase">Genuine Product</div>
                    </div>
                    <div className="space-y-2">
                        <div className="text-3xl font-black text-slate-900 italic">Secure</div>
                        <div className="text-[10px] font-black text-slate-400 tracking-widest uppercase">Encryption</div>
                    </div>
                 </div>
              </div>
            </motion.section>
        </div>

        {/* Brand Partners */}
        <div className="mt-48 pt-24 border-t border-slate-100">
             <div className="flex flex-wrap justify-center gap-12 md:gap-32 grayscale opacity-30">
                {['DHL Logistics', 'Stripe Payments', 'Mumbai Hub', 'Global SSL Secure'].map(p => (
                    <span key={p} className="text-xs font-black tracking-[0.4em] uppercase">{p}</span>
                ))}
             </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
