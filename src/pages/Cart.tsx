import { ShoppingBag, X, Check, ShieldCheck } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, subtotal } = useCart();
  const navigate = useNavigate();

  const handleCheckout = () => {
    navigate('/checkout');
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-white pt-32 pb-20 flex flex-col items-center justify-center px-4 text-center">
        <img 
          src="https://constant.myntassets.com/checkout/assets/img/empty-bag.webp" 
          alt="Empty Bag" 
          className="w-48 mb-8"
        />
        <h2 className="text-xl font-bold text-[#282c3f] mb-2">Hey, it feels so light!</h2>
        <p className="text-[#696b79] mb-8">There is nothing in your bag. Let's add some items.</p>
        <Link to="/shop" className="border border-[#ff3f6c] text-[#ff3f6c] px-12 py-3 rounded-sm font-bold uppercase hover:bg-[#ff3f6c] hover:text-white transition-all">
           Add items from wishlist
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pt-24 pb-20">
      <div className="max-w-[1100px] mx-auto px-4">
        
        {/* Progress Header */}
        <div className="flex items-center justify-center gap-4 py-8 mb-8 border-b border-[#eaeaec]">
           <span className="text-[12px] font-bold text-[#20bd99] tracking-widest uppercase border-b-2 border-[#20bd99] pb-1">Bag</span>
           <div className="w-10 h-px bg-[#d4d5d9]"></div>
           <span className="text-[12px] font-bold text-[#696b79] tracking-widest uppercase">Address</span>
           <div className="w-10 h-px bg-[#d4d5d9]"></div>
           <span className="text-[12px] font-bold text-[#696b79] tracking-widest uppercase">Payment</span>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left: Items List */}
          <div className="flex-1 space-y-4">
             <div className="p-4 border border-[#eaeaec] rounded-sm flex items-center justify-between">
                <p className="text-[14px] font-bold text-[#282c3f]">Check delivery time & services</p>
                <button className="text-[#ff3f6c] font-bold text-[12px] uppercase border border-[#ff3f6c] px-4 py-2 rounded-sm">Enter Pincode</button>
             </div>

             <div className="space-y-3">
                {cart.map((item) => (
                  <div key={`${item.id}-${item.size}`} className="p-4 border border-[#eaeaec] rounded-sm relative flex gap-4">
                     <div className="w-24 h-32 bg-[#f5f5f6] flex-shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                     </div>
                     <div className="flex-1 pr-6">
                        <h4 className="text-[14px] font-bold text-[#282c3f] mb-1">DRI by Driplet</h4>
                        <p className="text-[14px] text-[#282c3f] truncate mb-2">{item.name}</p>
                        <p className="text-[12px] text-[#282c3f] mb-4">
                           <span className="bg-[#f5f5f6] px-2 py-1 rounded-sm mr-2">Size: <strong>{item.size}</strong></span>
                           <span className="bg-[#f5f5f6] px-2 py-1 rounded-sm">Qty: <strong>{item.quantity}</strong></span>
                        </p>
                        <div className="flex items-center gap-2">
                           <span className="text-[14px] font-bold text-[#282c3f]">₹{item.price}</span>
                           <span className="text-[12px] text-[#696b79] line-through">₹{item.price * 1.5}</span>
                           <span className="text-[12px] text-[#ff905a]">33% OFF</span>
                        </div>
                     </div>
                     <button 
                        onClick={() => removeFromCart(item.id, item.size)}
                        className="absolute top-4 right-4 text-[#282c3f]"
                     >
                        <X size={20} />
                     </button>
                  </div>
                ))}
             </div>
          </div>

          {/* Right: Summary */}
          <div className="w-full lg:w-[350px] space-y-4">
             <div className="p-4 border border-[#eaeaec] rounded-sm">
                <h4 className="text-[12px] font-bold text-[#696b79] uppercase mb-4 tracking-wider">Coupons</h4>
                <div className="flex items-center justify-between">
                   <p className="text-[14px] font-bold text-[#282c3f]">Apply Coupons</p>
                   <button className="text-[#ff3f6c] border border-[#ff3f6c] px-4 py-1.5 font-bold text-[12px] uppercase">Apply</button>
                </div>
             </div>

             <div className="p-4 border border-[#eaeaec] rounded-sm space-y-4">
                <h4 className="text-[12px] font-bold text-[#696b79] uppercase tracking-wider">Price Details ({cart.length} items)</h4>
                
                <div className="flex justify-between text-[14px]">
                   <span className="text-[#282c3f]">Total MRP</span>
                   <span className="text-[#282c3f]">₹{Math.floor(subtotal * 1.5)}</span>
                </div>
                <div className="flex justify-between text-[14px]">
                   <span className="text-[#282c3f]">Discount on MRP</span>
                   <span className="text-[#03a685]">-₹{Math.floor(subtotal * 0.5)}</span>
                </div>
                <div className="flex justify-between text-[14px]">
                   <span className="text-[#282c3f]">Coupon Discount</span>
                   <button className="text-[#ff3f6c]">Apply Coupon</button>
                </div>
                <div className="flex justify-between text-[14px]">
                   <span className="text-[#282c3f]">Shipping Fee</span>
                   <span className="text-[#03a685]">FREE</span>
                </div>

                <div className="border-t border-[#eaeaec] pt-4 flex justify-between">
                   <span className="text-[16px] font-bold text-[#282c3f]">Total Amount</span>
                   <span className="text-[16px] font-bold text-[#282c3f]">₹{subtotal}</span>
                </div>

                <button 
                  onClick={handleCheckout}
                  className="w-full bg-[#ff3f6c] text-white py-4 rounded-sm font-bold text-[14px] uppercase hover:bg-[#f33560] transition-all tracking-wider"
                >
                   Place Order
                </button>
             </div>

             <div className="flex items-center justify-center gap-4 py-6 border-b border-[#eaeaec] opacity-50 grayscale">
                <img src="https://constant.myntassets.com/web/assets/img/55b08493-9c86-4da5-b040-028bc7412e8c1532342741544-pci_dss.png" alt="PCI" className="h-6" />
                <img src="https://constant.myntassets.com/web/assets/img/05139bc8-53e3-47a8-b6df-20163351d4541532342741513-visa.png" alt="Visa" className="h-6" />
                <img src="https://constant.myntassets.com/web/assets/img/2800de21-0309-4113-942f-87d3e660506e1532342741513-master_card.png" alt="MasterCard" className="h-6" />
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
