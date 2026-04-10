import { Truck, RotateCcw, CreditCard, Headphones, ShieldCheck, Gift, Clock, Star } from 'lucide-react';

const Services = () => {
  return (
    <div className="min-h-screen bg-[#f5f5f6] pt-[100px] pb-20">
      
      {/* Hero */}
      <div className="bg-white py-16 mb-8">
        <div className="max-w-[1200px] mx-auto px-4 md:px-10">
          <h1 className="text-[32px] md:text-[40px] font-[900] text-[#282c3f] uppercase tracking-tight mb-4">Our Services</h1>
          <p className="text-[16px] text-[#696b79] max-w-2xl">
            Everything we do is built around making your shopping experience seamless and delightful.
          </p>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-4 md:px-10 space-y-8">
        
        {/* Main Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { 
              icon: <Truck size={24} />, 
              title: 'Free Shipping', 
              desc: 'Free delivery on all prepaid orders above ₹499. Express delivery available in select cities.',
              highlight: 'FREE above ₹499'
            },
            { 
              icon: <RotateCcw size={24} />, 
              title: 'Easy Returns', 
              desc: '14-day hassle-free return policy. Doorstep pickup for returns in most locations.',
              highlight: '14-day returns'
            },
            { 
              icon: <CreditCard size={24} />, 
              title: 'Secure Payments', 
              desc: 'Multiple payment options — UPI, Cards, Net Banking, Wallets, and Cash on Delivery.',
              highlight: 'PCI DSS Compliant'
            },
            { 
              icon: <Headphones size={24} />, 
              title: '24/7 Support', 
              desc: 'Our customer service team is available round the clock via chat, email, and phone.',
              highlight: 'Always available'
            },
            { 
              icon: <ShieldCheck size={24} />, 
              title: '100% Authentic', 
              desc: 'Every product sold on Driplet is 100% original, sourced directly from brands.',
              highlight: 'Genuine guarantee'
            },
            { 
              icon: <Gift size={24} />, 
              title: 'Gift Services', 
              desc: 'Send gifts with personalized messages and premium gift wrapping options.',
              highlight: 'Gift wrapping available'
            },
          ].map((service, i) => (
            <div key={i} className="bg-white p-8 border border-[#eaeaec] hover:shadow-md transition-shadow space-y-4">
              <div className="w-12 h-12 bg-[#feeef2] rounded-full flex items-center justify-center text-[#ff3f6c]">
                {service.icon}
              </div>
              <h3 className="text-[16px] font-bold text-[#282c3f]">{service.title}</h3>
              <p className="text-[14px] text-[#696b79] leading-relaxed">{service.desc}</p>
              <span className="inline-block text-[12px] font-bold text-[#03a685] bg-[#03a685]/10 px-3 py-1 rounded-sm uppercase tracking-wider">
                {service.highlight}
              </span>
            </div>
          ))}
        </div>

        {/* Service Promise Banner */}
        <div className="bg-white p-8 md:p-12 border border-[#eaeaec]">
          <h2 className="text-[12px] font-bold text-[#ff3f6c] uppercase tracking-[0.3em] mb-8">The Driplet Promise</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: <Star size={20} />, text: 'Top-rated brands' },
              { icon: <Clock size={20} />, text: 'Fast delivery' },
              { icon: <RotateCcw size={20} />, text: 'Easy exchanges' },
              { icon: <ShieldCheck size={20} />, text: 'Buyer protection' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="text-[#282c3f] opacity-40">{item.icon}</div>
                <span className="text-[14px] font-bold text-[#282c3f] uppercase tracking-wider">{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Delivery Info */}
        <div className="bg-white p-8 md:p-12 border border-[#eaeaec]">
          <h2 className="text-[12px] font-bold text-[#ff3f6c] uppercase tracking-[0.3em] mb-8">Delivery Information</h2>
          <div className="space-y-6 text-[14px] text-[#535766] max-w-3xl">
            <div className="flex gap-4">
              <div className="w-2 h-2 bg-[#ff3f6c] rounded-full mt-2 shrink-0"></div>
              <p><strong className="text-[#282c3f]">Standard Delivery:</strong> 4-6 business days for most pin codes across India.</p>
            </div>
            <div className="flex gap-4">
              <div className="w-2 h-2 bg-[#ff3f6c] rounded-full mt-2 shrink-0"></div>
              <p><strong className="text-[#282c3f]">Express Delivery:</strong> 1-2 business days in metro cities (Mumbai, Delhi, Bangalore, Chennai, Hyderabad, Kolkata).</p>
            </div>
            <div className="flex gap-4">
              <div className="w-2 h-2 bg-[#ff3f6c] rounded-full mt-2 shrink-0"></div>
              <p><strong className="text-[#282c3f]">Cash on Delivery:</strong> Available at most pin codes with a small convenience fee of ₹49.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Services;
