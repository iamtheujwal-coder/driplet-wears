import { ShieldCheck, Sparkles, Globe, Target, Heart, Users, Award, TrendingUp } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen bg-[#f5f5f6] pt-[100px] pb-20">
      
      {/* Hero */}
      <div className="bg-white py-16 mb-8">
        <div className="max-w-[1200px] mx-auto px-4 md:px-10">
          <h1 className="text-[32px] md:text-[40px] font-[900] text-[#282c3f] uppercase tracking-tight mb-4">About Driplet</h1>
          <p className="text-[16px] text-[#696b79] max-w-2xl leading-relaxed">
            India's leading fashion & lifestyle destination — bringing you the best from global and homegrown brands.
          </p>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-4 md:px-10 space-y-8">
        
        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { value: '5000+', label: 'Brands', icon: <Award size={20} /> },
            { value: '8 Lakh+', label: 'Products', icon: <TrendingUp size={20} /> },
            { value: '1 Cr+', label: 'Happy Customers', icon: <Users size={20} /> },
            { value: '19000+', label: 'PIN Codes Served', icon: <Target size={20} /> },
          ].map((stat, i) => (
            <div key={i} className="bg-white p-6 text-center border border-[#eaeaec]">
              <div className="text-[#ff3f6c] flex justify-center mb-3">{stat.icon}</div>
              <h3 className="text-[24px] font-[900] text-[#282c3f]">{stat.value}</h3>
              <p className="text-[14px] text-[#696b79] font-bold uppercase tracking-wider mt-1">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Our Story */}
        <div className="bg-white p-8 md:p-12 border border-[#eaeaec]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-[12px] font-bold text-[#ff3f6c] uppercase tracking-[0.3em] mb-4">Our Story</h2>
              <h3 className="text-[24px] font-[900] text-[#282c3f] mb-6 leading-tight">
                Making fashion accessible to everyone, everywhere.
              </h3>
              <div className="space-y-4 text-[14px] text-[#535766] leading-relaxed">
                <p>
                  Driplet was born out of a desire for simplicity and quality. We believe that what you wear should be a reflection of your lifestyle—efficient, expressive, and enduring.
                </p>
                <p>
                  Founded in 2026, we've rapidly grown into a community of fashion-forward individuals who value substance as much as style. Our curated collections span across Men, Women, Kids, Home & Living, and Beauty.
                </p>
              </div>
            </div>
            <div className="aspect-[4/5] overflow-hidden bg-[#f5f5f6]">
              <img 
                src="https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=2574&auto=format&fit=crop" 
                alt="Brand Vision" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { icon: <ShieldCheck size={24} />, title: '100% Genuine', desc: 'Every product is sourced directly from brand-authorized channels.' },
            { icon: <Sparkles size={24} />, title: 'Curated Selection', desc: 'Our team handpicks the best styles from thousands of brands.' },
            { icon: <Globe size={24} />, title: 'Pan-India Delivery', desc: 'We deliver to 19,000+ pin codes with hassle-free returns.' },
          ].map((pillar, i) => (
            <div key={i} className="bg-white p-8 border border-[#eaeaec] space-y-4">
              <div className="w-12 h-12 bg-[#feeef2] rounded-full flex items-center justify-center text-[#ff3f6c]">
                {pillar.icon}
              </div>
              <h3 className="text-[16px] font-bold text-[#282c3f]">{pillar.title}</h3>
              <p className="text-[14px] text-[#696b79] leading-relaxed">{pillar.desc}</p>
            </div>
          ))}
        </div>

        {/* Why Shop With Us */}
        <div className="bg-white p-8 md:p-12 border border-[#eaeaec]">
          <h2 className="text-[12px] font-bold text-[#ff3f6c] uppercase tracking-[0.3em] mb-8">Why Driplet?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { title: 'Easy Returns', desc: '14-day hassle-free return policy on most products.' },
              { title: 'Secure Payments', desc: 'PCI DSS compliant payment gateway with multiple options.' },
              { title: 'Free Shipping', desc: 'Free delivery on prepaid orders above ₹499.' },
              { title: 'Exclusive Offers', desc: 'App-exclusive deals and early access to sales.' },
            ].map((item, i) => (
              <div key={i} className="flex gap-4 items-start">
                <div className="w-2 h-2 bg-[#ff3f6c] rounded-full mt-2 shrink-0"></div>
                <div>
                  <h4 className="text-[14px] font-bold text-[#282c3f] mb-1">{item.title}</h4>
                  <p className="text-[14px] text-[#696b79]">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default About;
