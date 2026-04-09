import { ShieldCheck, Sparkles, Globe, Target, Heart } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen bg-white pt-32 pb-20">
      <div className="max-w-[1000px] mx-auto px-4">
        
        <div className="text-center mb-16">
          <h1 className="text-[40px] font-bold text-[#282c3f] tracking-tight mb-4 text-center">About Driplet</h1>
          <p className="text-[18px] text-[#696b79] max-w-2xl mx-auto leading-relaxed">
            Redefining fashion for the modern era. Quality, expression, and accessibility in every thread.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-24">
          <div className="aspect-[4/5] rounded-sm overflow-hidden bg-[#f5f5f6]">
            <img 
               src="https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=2574&auto=format&fit=crop" 
               alt="Brand Vision" 
               className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>
          <div className="space-y-8">
            <h2 className="text-[28px] font-bold text-[#282c3f] leading-tight">
               Our mission is to bring high-end quality to your <span className="text-[#ff3f6c]">everyday essentials.</span>
            </h2>
            <div className="space-y-6 text-[16px] text-[#535766] leading-relaxed">
              <p>
                Driplet was born out of a desire for simplicity and quality. We believe that what you wear should be a reflection of your lifestyle—efficient, expressive, and enduring.
              </p>
              <p>
                Founded in 2026, we've rapidly grown into a community of fashion-forward individuals who value substance as much as style.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="p-4 bg-[#f5f5f6] rounded-sm text-center">
                 <Target size={20} className="mx-auto mb-2 text-[#ff3f6c]" />
                 <p className="text-[12px] font-bold text-[#282c3f] uppercase">Focus</p>
                 <p className="text-[11px] text-[#696b79]">Exceptional fits</p>
              </div>
              <div className="p-4 bg-[#f5f5f6] rounded-sm text-center">
                 <Heart size={20} className="mx-auto mb-2 text-[#ff3f6c]" />
                 <p className="text-[12px] font-bold text-[#282c3f] uppercase">Values</p>
                 <p className="text-[11px] text-[#696b79]">Transparency</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-[#eaeaec] pt-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: <ShieldCheck />, title: "Quality First", desc: "Every piece is crafted with premium fabrics and reinforced stitching." },
              { icon: <Sparkles />, title: "Modern Design", desc: "Minimalist silhouettes designed for versatile styling." },
              { icon: <Globe />, title: "Ethical Sourcing", desc: "We partner with ethical manufacturers for responsible production." }
            ].map((pillar, i) => (
              <div key={i} className="text-center space-y-4">
                <div className="w-12 h-12 bg-[#feeef2] rounded-full flex items-center justify-center text-[#ff3f6c] mx-auto mb-6">
                  {pillar.icon}
                </div>
                <h3 className="text-[18px] font-bold text-[#282c3f] tracking-tight">{pillar.title}</h3>
                <p className="text-[14px] text-[#696b79] leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
