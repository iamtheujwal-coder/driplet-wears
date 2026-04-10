import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useOrders } from '../context/OrderContext';
import { CheckCircle2 } from 'lucide-react';

declare global {
    interface Window {
        Razorpay: any;
    }
}

const Checkout = () => {
    const { user } = useAuth();
    const { cart, subtotal, clearCart } = useCart();
    const { placeOrder } = useOrders();
    const navigate = useNavigate();

    const [shipping, setShipping] = useState({
        fullName: '',
        mobile: '',
        address: '',
        city: '',
        state: '',
        pinCode: '',
        locality: ''
    });

    const total = subtotal;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const options = {
            key: "rzp_test_YourTestKey", // Provide actual test key
            amount: total * 100, // Razorpay works in paise
            currency: "INR",
            name: "Driplet Syndicate",
            description: "Premium Streetwear Order",
            image: "/favicon.svg",
            handler: async function (response: any) {
                // Payment Success
                try {
                    const orderId = await placeOrder(cart, total, { 
                        ...shipping, 
                        email: user?.email || 'user@example.com' 
                    });
                    clearCart();
                    navigate(`/order-success?id=${orderId}&payment_id=${response.razorpay_payment_id}`);
                } catch (error) {
                    console.error("Order failed to save to database:", error);
                    alert("Payment succeeded but order failed to save. Please contact support.");
                }
            },
            prefill: {
                name: shipping.fullName,
                email: user?.email || "",
                contact: shipping.mobile
            },
            theme: {
                color: "#ff3f6c"
            }
        };

        try {
            const rzp = new window.Razorpay(options);
            rzp.on('payment.failed', function (response: any) {
                console.error(response.error);
                alert("Payment Failed. Please try again.");
            });
            rzp.open();
        } catch (error) {
            console.error("Razorpay SDK not loaded:", error);
            // Fallback for when Razorpay is not loading (e.g. adblocker)
            alert("Payment Gateway Failed to Load. Please disable Adblockers and try again.");
        }
    };

    if (cart.length === 0) {
        return (
            <div className="min-h-screen pt-32 flex flex-col items-center justify-center bg-white px-4 text-center">
                <img src="https://constant.myntassets.com/checkout/assets/img/empty-bag.webp" alt="Empty" className="w-48 mb-6" />
                <h2 className="text-xl font-bold mb-8">Your bag is empty!</h2>
                <Link to="/shop" className="bg-[#ff3f6c] text-white px-10 py-3 rounded-sm font-bold uppercase">Shop Now</Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white pt-24 pb-20">
            <div className="max-w-[1100px] mx-auto px-4">
                
                {/* Progress Header */}
                <div className="flex items-center justify-center gap-4 py-8 mb-8 border-b border-[#eaeaec]">
                   <span className="text-[12px] font-bold text-[#20bd99] tracking-widest uppercase">Bag</span>
                   <div className="w-10 h-px bg-[#20bd99]"></div>
                   <span className="text-[12px] font-bold text-[#20bd99] tracking-widest uppercase border-b-2 border-[#20bd99] pb-1">Address</span>
                   <div className="w-10 h-px bg-[#d4d5d9]"></div>
                   <span className="text-[12px] font-bold text-[#696b79] tracking-widest uppercase">Payment</span>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col lg:flex-row gap-12">
                    {/* Left: Address Form */}
                    <div className="flex-1 space-y-8">
                        <div>
                            <h2 className="text-[16px] font-bold text-[#282c3f] uppercase mb-6 tracking-wider">Contact Details</h2>
                            <div className="space-y-4">
                                <input 
                                    required 
                                    type="text" 
                                    placeholder="Name*" 
                                    className="w-full border border-[#d4d5d9] px-4 py-3 rounded-sm text-sm outline-none focus:border-[#282c3f]"
                                    value={shipping.fullName}
                                    onChange={(e) => setShipping({...shipping, fullName: e.target.value})}
                                />
                                <input 
                                    required 
                                    type="text" 
                                    placeholder="Mobile No*" 
                                    className="w-full border border-[#d4d5d9] px-4 py-3 rounded-sm text-sm outline-none focus:border-[#282c3f]"
                                    value={shipping.mobile}
                                    onChange={(e) => setShipping({...shipping, mobile: e.target.value})}
                                />
                            </div>
                        </div>

                        <div>
                            <h2 className="text-[16px] font-bold text-[#282c3f] uppercase mb-6 tracking-wider">Address</h2>
                            <div className="space-y-4">
                                <input 
                                    required 
                                    type="text" 
                                    placeholder="Pin Code*" 
                                    className="w-full border border-[#d4d5d9] px-4 py-3 rounded-sm text-sm outline-none focus:border-[#282c3f]"
                                    value={shipping.pinCode}
                                    onChange={(e) => setShipping({...shipping, pinCode: e.target.value})}
                                />
                                <input 
                                    required 
                                    type="text" 
                                    placeholder="Address (House No, Building, Street, Area)*" 
                                    className="w-full border border-[#d4d5d9] px-4 py-3 rounded-sm text-sm outline-none focus:border-[#282c3f]"
                                    value={shipping.address}
                                    onChange={(e) => setShipping({...shipping, address: e.target.value})}
                                />
                                <input 
                                    required 
                                    type="text" 
                                    placeholder="Locality / Town*" 
                                    className="w-full border border-[#d4d5d9] px-4 py-3 rounded-sm text-sm outline-none focus:border-[#282c3f]"
                                    value={shipping.locality}
                                    onChange={(e) => setShipping({...shipping, locality: e.target.value})}
                                />
                                <div className="flex gap-4">
                                    <input 
                                        required 
                                        type="text" 
                                        placeholder="City / District*" 
                                        className="flex-1 border border-[#d4d5d9] px-4 py-3 rounded-sm text-sm outline-none focus:border-[#282c3f]"
                                        value={shipping.city}
                                        onChange={(e) => setShipping({...shipping, city: e.target.value})}
                                    />
                                    <input 
                                        required 
                                        type="text" 
                                        placeholder="State*" 
                                        className="flex-1 border border-[#d4d5d9] px-4 py-3 rounded-sm text-sm outline-none focus:border-[#282c3f]"
                                        value={shipping.state}
                                        onChange={(e) => setShipping({...shipping, state: e.target.value})}
                                    />
                                </div>
                            </div>
                        </div>

                        <div>
                            <h2 className="text-[12px] font-bold text-[#696b79] uppercase mb-4 tracking-wider">Save Address As</h2>
                            <div className="flex gap-4">
                                {['Home', 'Work'].map(type => (
                                    <button 
                                        key={type}
                                        type="button"
                                        className="px-6 py-2 border border-[#d4d5d9] rounded-full text-sm font-bold text-[#282c3f] hover:border-[#ff3f6c] hover:text-[#ff3f6c]"
                                    >
                                        {type}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <button 
                            type="submit"
                            className="w-full bg-[#ff3f6c] text-white py-4 rounded-sm font-bold text-[14px] uppercase tracking-wider hover:bg-[#f33560]"
                        >
                            Proceed To Pay
                        </button>
                    </div>

                    {/* Right: Summary */}
                    <div className="w-full lg:w-[350px]">
                        <div className="lg:sticky lg:top-32 space-y-4">
                            <h2 className="text-[12px] font-bold text-[#696b79] uppercase tracking-wider border-b border-[#eaeaec] pb-3">Delivery Estimates</h2>
                            <div className="space-y-6">
                                {cart.map(item => (
                                    <div key={item.id} className="flex gap-4 items-center">
                                        <img src={item.image} className="w-12 h-16 object-cover" alt="" />
                                        <div className="text-[12px]">
                                            <p className="text-[#282c3f]">Estimated delivery by <span className="font-bold">15 Apr 2026</span></p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="pt-8 space-y-4">
                                <h2 className="text-[12px] font-bold text-[#696b79] uppercase tracking-wider">Price Details</h2>
                                <div className="space-y-3 text-[14px]">
                                    <div className="flex justify-between">
                                        <span className="text-[#282c3f]">Total MRP</span>
                                        <span className="text-[#282c3f]">₹{Math.floor(subtotal * 1.5)}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-[#282c3f]">Discount on MRP</span>
                                        <span className="text-[#03a685]">-₹{Math.floor(subtotal * 0.5)}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-[#282c3f]">Coupon Discount</span>
                                        <span className="text-[#ff3f6c]">Apply Coupon</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-[#282c3f]">Shipping Fee</span>
                                        <span className="text-[#03a685]">FREE</span>
                                    </div>
                                    <div className="border-t border-[#eaeaec] pt-3 flex justify-between">
                                        <span className="text-[16px] font-bold text-[#282c3f]">Total Amount</span>
                                        <span className="text-[16px] font-bold text-[#282c3f]">₹{total}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Checkout;
