import { Truck, ShieldCheck, Sparkles, Headphones } from 'lucide-react';
import { Link } from 'react-router-dom';

const Services = () => {
  const services = [
    {
      icon: <Truck size={32} />,
      title: "Expedited Shipping",
      label: "Logistics",
      link: "/tracking",
      desc: "Fast, reliable delivery across the globe. Track your order in real-time from our warehouse to your doorstep."
    },
    {
      icon: <ShieldCheck size={32} />,
      title: "Easy Returns",
      label: "Protection",
      link: "/contact",
      desc: "Stress-free 30-day returns. If it doesn't fit or you've changed your mind, we've got you covered."
    },
    {
      icon: <Sparkles size={32} />,
      title: "Exclusive Access",
      label: "Membership",
      link: "/shop",
      desc: "Join our community for early access to new drops, limited edition releases, and special member-only events."
    },
    {
      icon: <Headphones size={32} />,
      title: "24/7 Support",
      label: "Concierge",
      link: "/contact",
      desc: "Our dedicated support team is available around the clock to help with sizing, styling, and order inquiries."
    }
  ];

  return (
    <div className="min-h-screen bg-[#f5f5f6] pt-32 pb-20">
      <div className="max-w-[1100px] mx-auto px-4">
        
        <div className="text-center mb-16">
          <h1 className="text-[36px] font-bold text-[#282c3f] tracking-tight mb-2">Customer Experience</h1>
          <p className="text-[16px] text-[#696b79] max-w-xl mx-auto">
            We're committed to providing the best shopping experience, from discovery to delivery.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, i) => (
            <Link 
              to={service.link}
              key={i}
              className="bg-white p-10 rounded-sm border border-[#eaeaec] flex flex-col items-center text-center space-y-4 hover:shadow-md transition-shadow group"
            >
              <div className="w-16 h-16 bg-[#feeef2] rounded-full flex items-center justify-center text-[#ff3f6c] group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <div className="space-y-2">
                <span className="text-[10px] font-bold text-[#ff3f6c] uppercase tracking-widest">{service.label}</span>
                <h3 className="text-[20px] font-bold text-[#282c3f]">{service.title}</h3>
                <p className="text-[14px] text-[#696b79] leading-relaxed max-w-xs">{service.desc}</p>
              </div>
              <button className="text-[#ff3f6c] font-bold text-[12px] uppercase pt-2">Learn More</button>
            </Link>
          ))}
        </div>

        {/* Feature Banner */}
        <div className="mt-16 bg-white p-12 rounded-sm border border-[#eaeaec] flex flex-col md:flex-row items-center justify-between gap-8">
           <div className="space-y-2 text-center md:text-left">
              <h2 className="text-[24px] font-bold text-[#282c3f]">100% Original Products</h2>
              <p className="text-[14px] text-[#696b79]">Every item we ship is guaranteed genuine and of the highest quality.</p>
           </div>
           <Link to="/contact" className="bg-[#282c3f] text-white px-10 py-4 rounded-sm font-bold text-[14px] uppercase tracking-wider hover:bg-[#424553]">
              Contact Support
           </Link>
        </div>
      </div>
    </div>
  );
};

export default Services;
