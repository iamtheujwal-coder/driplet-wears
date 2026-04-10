import { Phone, Mail, MapPin, MessageCircle, Clock, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Contact = () => {
  return (
    <div className="min-h-screen bg-[#f5f5f6] pt-[100px] pb-20">
      
      {/* Hero */}
      <div className="bg-white py-16 mb-8">
        <div className="max-w-[1200px] mx-auto px-4 md:px-10">
          <h1 className="text-[32px] md:text-[40px] font-[900] text-[#282c3f] uppercase tracking-tight mb-4">Help & Support</h1>
          <p className="text-[16px] text-[#696b79] max-w-2xl">
            We're here to help. Reach out to us through any of the channels below.
          </p>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-4 md:px-10 space-y-8">
        
        {/* Quick Links */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { icon: <Phone size={24} />, title: 'Call Us', info: '+91 80-46112345', sub: 'Mon - Sat, 9AM - 9PM' },
            { icon: <Mail size={24} />, title: 'Email Us', info: 'support@driplet.in', sub: 'Response within 24 hours' },
            { icon: <MessageCircle size={24} />, title: 'Live Chat', info: 'Start a conversation', sub: 'Available 24/7' },
          ].map((item, i) => (
            <div key={i} className="bg-white p-8 border border-[#eaeaec] hover:shadow-md transition-shadow cursor-pointer">
              <div className="w-12 h-12 bg-[#feeef2] rounded-full flex items-center justify-center text-[#ff3f6c] mb-6">
                {item.icon}
              </div>
              <h3 className="text-[16px] font-bold text-[#282c3f] mb-2">{item.title}</h3>
              <p className="text-[14px] font-bold text-[#ff3f6c] mb-1">{item.info}</p>
              <p className="text-[12px] text-[#696b79]">{item.sub}</p>
            </div>
          ))}
        </div>

        {/* FAQs Section */}
        <div className="bg-white p-8 md:p-12 border border-[#eaeaec]">
          <h2 className="text-[12px] font-bold text-[#ff3f6c] uppercase tracking-[0.3em] mb-8">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { q: 'How do I track my order?', a: 'Go to "My Orders" or use the Track Order page with your Order ID.' },
              { q: 'What is the return policy?', a: 'Most products can be returned within 14 days of delivery.' },
              { q: 'How do I cancel an order?', a: 'You can cancel before it\'s shipped from "My Orders" section.' },
              { q: 'What payment methods are accepted?', a: 'We accept UPI, Credit/Debit Cards, Net Banking, Wallets, and COD.' },
              { q: 'How do I apply a coupon?', a: 'Enter your coupon code on the Cart page before checkout.' },
            ].map((faq, i) => (
              <div key={i} className="border border-[#eaeaec] p-6 hover:bg-[#f5f5f6] transition-colors cursor-pointer">
                <div className="flex items-center justify-between">
                  <h4 className="text-[14px] font-bold text-[#282c3f]">{faq.q}</h4>
                  <ChevronRight size={16} className="text-[#696b79] shrink-0" />
                </div>
                <p className="text-[14px] text-[#696b79] mt-2">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white p-8 md:p-12 border border-[#eaeaec]">
          <h2 className="text-[12px] font-bold text-[#ff3f6c] uppercase tracking-[0.3em] mb-8">Send Us a Message</h2>
          <form className="space-y-6 max-w-[600px]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input 
                type="text" 
                placeholder="Full Name*" 
                className="w-full border border-[#d4d5d9] px-4 py-3 text-sm outline-none focus:border-[#282c3f]"
              />
              <input 
                type="email" 
                placeholder="Email*" 
                className="w-full border border-[#d4d5d9] px-4 py-3 text-sm outline-none focus:border-[#282c3f]"
              />
            </div>
            <select className="w-full border border-[#d4d5d9] px-4 py-3 text-sm outline-none focus:border-[#282c3f] text-[#696b79]">
              <option>Select Topic</option>
              <option>Order Related</option>
              <option>Returns & Refunds</option>
              <option>Payment Issues</option>
              <option>Account Related</option>
              <option>Other</option>
            </select>
            <textarea 
              placeholder="Describe your issue*" 
              rows={4}
              className="w-full border border-[#d4d5d9] px-4 py-3 text-sm outline-none focus:border-[#282c3f] resize-none"
            ></textarea>
            <button className="bg-[#ff3f6c] text-white px-10 py-3 font-bold text-[14px] uppercase tracking-wider hover:bg-[#f33560] transition-colors">
              Submit
            </button>
          </form>
        </div>

        {/* Store Location */}
        <div className="bg-white p-8 md:p-12 border border-[#eaeaec]">
          <div className="flex items-center gap-3 mb-6">
            <MapPin size={20} className="text-[#ff3f6c]" />
            <h2 className="text-[16px] font-bold text-[#282c3f] uppercase tracking-wider">Registered Office</h2>
          </div>
          <div className="text-[14px] text-[#535766] space-y-1">
            <p className="font-bold text-[#282c3f]">Driplet Fashion Pvt. Ltd.</p>
            <p>Buildings Alyssa, Begonia & Clover, Embassy Tech Village</p>
            <p>Outer Ring Road, Devarabeesanahalli Village</p>
            <p>Varthur Hobli, Bengaluru - 560103, India</p>
          </div>
          <div className="flex items-center gap-2 mt-6 text-[12px] text-[#696b79]">
            <Clock size={14} />
            <span>Mon - Fri: 9:00 AM - 6:00 PM IST</span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Contact;
