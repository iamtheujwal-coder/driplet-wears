import { motion } from 'framer-motion';
import { Shield, Zap, Globe, ArrowRight } from 'lucide-react';

const About = () => {
  const pillars = [
    { 
      title: "DURABILITY", 
      icon: <Shield size={24} />, 
      desc: "Engineered for the chaos of the concrete jungle. Every stitch is a reinforcement of our commitment to longevity." 
    },
    { 
      title: "AESTHETIC", 
      icon: <Zap size={24} />, 
      desc: "Minimalist silhouettes infused with cyberpunk utility. We design for those who operate in the shadows of the future." 
    },
    { 
      title: "AUTHENTICITY", 
      icon: <Globe size={24} />, 
      desc: "No corporate filters. Just raw, unfiltered street culture translated into wearable high-performance assets." 
    }
  ];

  return (
    <div className="min-h-screen bg-[var(--noir-bg)] pt-32 pb-24">
      <div className="container">
        {/* Header - Industrial Manifesto */}
        <div className="relative mb-24 overflow-hidden py-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <span className="text-[var(--noir-secondary)] font-bold tracking-[0.5em] text-[10px] mb-6 block uppercase">EST_2k26 // DRIPLET_SYSTEM</span>
            <h1 className="text-7xl md:text-9xl font-black tracking-tighter uppercase leading-none italic text-transparent stroke-noir">
               MISSION: <span className="text-[var(--noir-on-surface)] not-italic underline decoration-[var(--noir-primary)] decoration-4 underline-offset-8">MANIFESTO.</span>
            </h1>
          </motion.div>
        </div>

        {/* Story Section - High Fidelity Editorial */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center mb-48">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative aspect-[4/5] lg:aspect-auto lg:h-[700px] overflow-hidden rounded-[var(--radius)] group"
          >
            <img 
               src="https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=2574&auto=format&fit=crop" 
               alt="Brand Genesis Noir" 
               className="w-full h-full object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000 scale-105 group-hover:scale-100"
            />
            {/* Overlay Info */}
            <div className="absolute inset-x-8 bottom-8 p-8 glass-card border-none">
                <span className="text-[9px] font-black tracking-[0.5em] text-[var(--noir-primary)] uppercase">ASSET_REF: ORIGIN_01</span>
                <p className="text-xs font-bold tracking-widest text-zinc-400 mt-2 italic uppercase">/ CAPTURED_IN_NEO_TOKYO_2026</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-12"
          >
            <div className="space-y-6">
                <h2 className="text-5xl font-black tracking-tighter uppercase leading-none italic">Redefining the <br /> <span className="text-[var(--noir-primary)] not-italic">Driplet Standard.</span></h2>
                <div className="h-1 w-24 bg-[var(--noir-primary)]"></div>
            </div>
            
            <p className="text-lg text-zinc-400 font-medium tracking-wide uppercase leading-relaxed opacity-80 italic">
              Driplet was born from a simple observation: the street is the new catwalk. We don't follow trends; we observe the culture and translate it into apparel that speaks volumes without saying a word.
            </p>
            
            <p className="text-sm text-zinc-500 font-bold tracking-[0.2em] uppercase leading-loose border-l-2 border-zinc-800 pl-8">
              Our garments are not mere clothing. They are defensive layers against the mundane, architectural silhouettes designed for the modern urban nomad. We operate at the intersection of utility and high-editorial aesthetic.
            </p>
            
            <div className="pt-8">
                <button className="btn-primary flex items-center gap-4 group">
                    EXPLORE THE ARCHIVE <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                </button>
            </div>
          </motion.div>
        </section>

        {/* Pillars Section - Functional Grid */}
        <section className="mb-48">
            <div className="text-center mb-24">
                <span className="text-[var(--noir-primary)] font-black tracking-[0.5em] text-[10px] mb-4 block uppercase">SYSTEM_FOUNDATIONS</span>
                <h2 className="text-6xl font-black uppercase tracking-tighter italic">OUR_PILLARS.</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {pillars.map((pillar, i) => (
                <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.2 }}
                    className="glass-card p-12 space-y-8 group hover:translate-y--2 transition-all duration-500"
                >
                  <div className="w-16 h-16 flex items-center justify-center rounded-full bg-[var(--noir-bg)] border border-[var(--glass-border)] text-[var(--noir-primary)] group-hover:scale-110 group-hover:text-white transition-all duration-500">
                    {pillar.icon}
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-xl font-black tracking-widest uppercase italic">{pillar.title}</h3>
                    <p className="text-[10px] text-zinc-500 font-bold tracking-[0.2em] uppercase leading-loose opacity-70 group-hover:opacity-100 transition-opacity">{pillar.desc}</p>
                  </div>
                  <div className="text-[9px] font-black text-zinc-800 tracking-widest uppercase">PROTOCOL_0{i+1}</div>
                </motion.div>
              ))}
            </div>
        </section>

        {/* Community Callout - The Syndicate */}
        <motion.section 
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative glass-card p-16 md:p-32 text-center overflow-hidden"
        >
          <div className="relative z-10 space-y-12">
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase mb-10 leading-none italic">Join the <br /> <span className="text-[var(--noir-primary)] not-italic">Syndicate.</span></h2>
            <p className="text-[10px] text-zinc-400 font-bold tracking-[0.4em] uppercase mb-12 max-w-xl mx-auto opacity-70 leading-relaxed">
              BECOME PART OF THE UNDERGROUND SYSTEM DEFINING THE FUTURE OF STREETWEAR. GAIN EXCLUSIVE ACCESS TO DROP_ALERTS AND EARLY_ARCHIVE_ENTRY.
            </p>
            
            <div className="flex flex-col md:flex-row items-center justify-center gap-6 max-w-2xl mx-auto mt-16">
                <input 
                    type="email" 
                    placeholder="ENTER_ENCRYPTED_EMAIL" 
                    className="w-full md:flex-grow bg-[var(--noir-bg)] border border-zinc-900 px-8 py-5 text-[10px] font-black tracking-[0.3em] uppercase text-white focus:outline-none focus:border-[var(--noir-primary)] transition-all rounded-sm"
                />
                <button className="btn-primary shrink-0 w-full md:w-auto px-12 py-5 justify-center group overflow-hidden relative">
                    <span className="relative z-10 group-hover:scale-110 transition-transform block">AUTHENTICATE</span>
                    <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                </button>
            </div>
          </div>
          
          {/* Background Text Overlay */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20vw] font-black text-white/2 uppercase italic tracking-tighter -z-0 select-none">SYNDICATE</div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--noir-primary)]/10 blur-[150px] -z-10"></div>
        </motion.section>
      </div>
    </div>
  );
};

export default About;
