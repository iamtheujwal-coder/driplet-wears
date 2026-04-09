import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { useState } from 'react';

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-white pt-32 pb-20">
      <div className="max-w-[1000px] mx-auto px-4">
        
        <div className="text-center mb-16">
          <h1 className="text-[40px] font-bold text-[#282c3f] tracking-tight mb-4">Contact Us</h1>
          <p className="text-[18px] text-[#696b79] max-w-xl mx-auto">
            We're here to help you with any questions or concerns you may have.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div className="space-y-12">
            <div className="space-y-4">
              <h2 className="text-[20px] font-bold text-[#282c3f] uppercase tracking-wider">Get in touch</h2>
              <p className="text-[16px] text-[#696b79] leading-relaxed">
                Whether you have a question about features, trials, pricing, or anything else, our team is ready to answer all your questions.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 bg-[#f5f5f6] rounded-full flex items-center justify-center text-[#ff3f6c]">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-[12px] font-bold text-[#282c3f] uppercase tracking-widest">Email</p>
                  <p className="text-[16px] text-[#696b79]">support@dripletwears.com</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 bg-[#f5f5f6] rounded-full flex items-center justify-center text-[#ff3f6c]">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-[12px] font-bold text-[#282c3f] uppercase tracking-widest">Phone</p>
                  <p className="text-[16px] text-[#696b79]">+91 (800) 123-4567</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 bg-[#f5f5f6] rounded-full flex items-center justify-center text-[#ff3f6c]">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-[12px] font-bold text-[#282c3f] uppercase tracking-widest">Location</p>
                  <p className="text-[16px] text-[#696b79]">Unit 9, Bandra East, Mumbai 400051</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-[#f5f5f6] p-8 md:p-12 rounded-sm border border-[#eaeaec]">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-10">
                <div className="w-16 h-16 bg-[#03a685] text-white rounded-full flex items-center justify-center mb-6">
                   <Send size={24} />
                </div>
                <h3 className="text-[20px] font-bold text-[#282c3f] mb-2">Message Sent!</h3>
                <p className="text-[#696b79] text-sm">We'll get back to you within 24 hours.</p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="mt-8 text-[#ff3f6c] font-bold text-sm uppercase"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h3 className="text-[18px] font-bold text-[#282c3f] mb-2">Send a Message</h3>
                <div className="space-y-4">
                  <input 
                    required
                    type="text" 
                    placeholder="Full Name*" 
                    className="w-full border border-[#d4d5d9] px-4 py-3 rounded-sm text-sm outline-none focus:border-[#282c3f] bg-white transition-all"
                  />
                  <input 
                    required
                    type="email" 
                    placeholder="Email Address*" 
                    className="w-full border border-[#d4d5d9] px-4 py-3 rounded-sm text-sm outline-none focus:border-[#282c3f] bg-white transition-all"
                  />
                  <textarea 
                    required
                    placeholder="Your Message*" 
                    rows={5}
                    className="w-full border border-[#d4d5d9] px-4 py-3 rounded-sm text-sm outline-none focus:border-[#282c3f] bg-white transition-all resize-none"
                  ></textarea>
                </div>
                <button 
                  type="submit"
                  className="w-full bg-[#ff3f6c] text-white py-4 rounded-sm font-bold text-[14px] uppercase tracking-wider hover:bg-[#f33560] transition-all"
                >
                  Submit Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
