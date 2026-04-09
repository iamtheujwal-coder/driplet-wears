import { useSearchParams, Link } from 'react-router-dom';
import { ShoppingBag, CheckCircle, Smartphone } from 'lucide-react';

const OrderSuccess = () => {
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get('id') || 'DRP-77291';

  return (
    <div className="min-h-screen bg-[#f5f5f6] pt-24 pb-20">
      <div className="max-w-[800px] mx-auto px-4">
        
        <div className="bg-white rounded-sm shadow-sm border border-[#eaeaec] overflow-hidden">
          {/* Top Success Banner */}
          <div className="bg-[#03a685]/10 p-12 text-center flex flex-col items-center">
            <div className="w-20 h-20 bg-[#03a685] text-white rounded-full flex items-center justify-center mb-6 shadow-lg">
              <CheckCircle size={40} />
            </div>
            <h1 className="text-[24px] font-bold text-[#282c3f] mb-2">Order Confirmed</h1>
            <p className="text-[#696b79] text-[16px]">Your order <span className="font-bold text-[#282c3f] tracking-tight">#{orderId}</span> has been placed successfully</p>
          </div>

          <div className="p-8 md:p-12 space-y-12">
            {/* Delivery Update Info */}
            <div className="flex gap-6 items-start">
              <div className="w-12 h-12 bg-[#f5f5f6] rounded-full flex items-center justify-center shrink-0">
                <Smartphone size={24} className="text-[#696b79]" />
              </div>
              <div className="space-y-1">
                <h3 className="text-[16px] font-bold text-[#282c3f]">Order updates on your phone</h3>
                <p className="text-[14px] text-[#696b79] leading-relaxed">
                  We'll send you updates on your email and phone number about your order status. You can also track your order in the <span className="font-bold">My Orders</span> section.
                </p>
              </div>
            </div>

            {/* Promotional - You Saved */}
            <div className="bg-[#fcf8e3] p-4 rounded-sm border border-[#faebcc] flex items-center justify-center gap-2">
              <p className="text-[14px] text-[#8a6d3b] font-bold">
                You saved ₹450 on this order! 🎉
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to={`/tracking?id=${orderId}`} 
                className="flex-1 bg-[#ff3f6c] text-white py-4 rounded-sm font-bold text-[14px] uppercase tracking-wider text-center hover:bg-[#f33560] transition-all"
              >
                Track Order
              </Link>
              <Link 
                to="/shop" 
                className="flex-1 border border-[#d4d5d9] text-[#282c3f] py-4 rounded-sm font-bold text-[14px] uppercase tracking-wider text-center hover:border-[#282c3f] transition-all"
              >
                Continue Shopping
              </Link>
            </div>
            
            <div className="pt-8 border-t border-[#f5f5f6] text-center">
               <div className="flex items-center justify-center gap-4 opacity-50">
                  <ShoppingBag size={20} className="text-[#696b79]" />
                  <span className="text-[12px] font-bold uppercase tracking-widest text-[#696b79]">Driplet Experience</span>
               </div>
            </div>
          </div>
        </div>

        {/* Bottom Help */}
        <div className="mt-8 text-center text-[12px] text-[#696b79]">
          <p>Need help? <Link to="/contact" className="text-[#ff3f6c] font-bold">Contact Support</Link></p>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;
