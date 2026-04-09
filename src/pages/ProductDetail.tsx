import { useState, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Star, ShoppingBag, Heart, Truck, RotateCcw, ShieldCheck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import productsData from '../data/products.json';

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const [selectedSize, setSelectedSize] = useState('');
    const [pincode, setPincode] = useState('');

    const product = useMemo(() => {
        return productsData.find(p => p.id.toString() === id);
    }, [id]);

    if (!product) {
        return (
            <div className="min-h-screen pt-48 flex items-center justify-center bg-white px-6">
                <div className="text-center">
                    <h1 className="text-2xl font-bold mb-4">Product Not Found</h1>
                    <Link to="/shop" className="text-[#ff3f6c] font-bold">Return to Shop</Link>
                </div>
            </div>
        );
    }

    const originalPrice = Math.floor(product.price * 1.5);
    const discountPercent = 33;

    const handleAddToCart = () => {
        if (!selectedSize) {
           alert("Please select a size");
           return;
        }
        addToCart({ ...product, quantity: 1, size: selectedSize });
        navigate('/cart');
    };

    return (
        <div className="min-h-screen bg-white pt-24 pb-20">
            <div className="max-w-[1240px] mx-auto px-4">
                {/* Breadcrumbs */}
                <nav className="flex items-center gap-2 py-8 text-[14px]">
                    <Link to="/" className="text-[#282c3f] hover:font-bold">Home</Link>
                    <span className="text-[#696b79]">/</span>
                    <Link to="/shop" className="text-[#282c3f] hover:font-bold">Clothing</Link>
                    <span className="text-[#696b79]">/</span>
                    <span className="font-bold text-[#282c3f]">{product.name}</span>
                </nav>

                <div className="flex flex-col md:flex-row gap-12">
                    {/* Left: Image Gallery */}
                    <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="aspect-[3/4] overflow-hidden">
                           <img src={product.image} alt={product.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 cursor-zoom-in" />
                        </div>
                        <div className="aspect-[3/4] overflow-hidden">
                           <img src={product.image} alt={product.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 cursor-zoom-in" />
                        </div>
                        <div className="aspect-[3/4] overflow-hidden">
                           <img src={product.image} alt={product.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 cursor-zoom-in" />
                        </div>
                        <div className="aspect-[3/4] overflow-hidden">
                           <img src={product.image} alt={product.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 cursor-zoom-in" />
                        </div>
                    </div>

                    {/* Right: Product Details */}
                    <div className="w-full md:w-[450px] space-y-6 md:sticky md:top-24 h-fit">
                        <div>
                            <h1 className="text-[24px] font-bold text-[#282c3f] mb-1 uppercase">DRI by Driplet</h1>
                            <h2 className="text-[20px] text-[#696b79] font-normal leading-tight">{product.name}</h2>
                            <div className="mt-4 flex items-center gap-1 border border-[#eaeaec] w-fit px-2 py-1 rounded-sm cursor-pointer hover:border-[#282c3f]">
                               <span className="text-[14px] font-bold">4.2</span>
                               <Star size={14} className="fill-[#14958f] text-[#14958f]" />
                               <span className="text-[#696b79] border-l border-[#eaeaec] pl-1 ml-1 text-[14px]">2.1k Ratings</span>
                            </div>
                        </div>

                        <div className="border-t border-[#eaeaec] pt-6 flex items-baseline gap-3">
                            <span className="text-[24px] font-bold text-[#282c3f]">₹{product.price}</span>
                            <span className="text-[20px] text-[#696b79] line-through">MRP ₹{originalPrice}</span>
                            <span className="text-[20px] text-[#ff905a] font-bold">({discountPercent}% OFF)</span>
                        </div>
                        <p className="text-[14px] font-bold text-[#03a685]">inclusive of all taxes</p>

                        {/* Size Selection */}
                        <div className="pt-6">
                            <div className="flex justify-between items-center mb-4">
                               <h3 className="text-[16px] font-bold text-[#282c3f] uppercase">Select Size</h3>
                               <button className="text-[#ff3f6c] text-[14px] font-bold uppercase hover:underline">Size Chart {'>'}</button>
                            </div>
                            <div className="flex flex-wrap gap-4">
                                {['S', 'M', 'L', 'XL', 'XXL'].map(size => (
                                    <button 
                                        key={size}
                                        onClick={() => setSelectedSize(size)}
                                        className={`w-12 h-12 flex items-center justify-center rounded-full border-2 text-[14px] font-bold transition-all ${
                                            selectedSize === size 
                                            ? 'border-[#ff3f6c] text-[#ff3f6c]' 
                                            : 'border-[#eaeaec] text-[#282c3f] hover:border-[#ff3f6c]/50'
                                        }`}
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="pt-8 flex gap-4">
                            <button 
                                onClick={handleAddToCart}
                                className="flex-1 bg-[#ff3f6c] text-white py-4 rounded-sm font-bold flex items-center justify-center gap-3 hover:bg-[#f33560] transition-all"
                            >
                                <ShoppingBag size={20} /> ADD TO BAG
                            </button>
                            <button className="flex-1 border border-[#d4d5d9] text-[#282c3f] py-4 rounded-sm font-bold flex items-center justify-center gap-3 hover:border-[#282c3f] transition-all">
                                <Heart size={20} /> WISHLIST
                            </button>
                        </div>

                        {/* Delivery Options */}
                        <div className="pt-10 space-y-6">
                            <h3 className="text-[16px] font-bold text-[#282c3f] uppercase flex items-center gap-4">
                                Delivery Options <Truck size={20} />
                            </h3>
                            <div className="flex border border-[#eaeaec] rounded-sm max-w-sm">
                                <input 
                                    type="text" 
                                    placeholder="Enter Pincode" 
                                    className="flex-1 px-4 py-3 outline-none text-sm font-bold"
                                    value={pincode}
                                    onChange={(e) => setPincode(e.target.value)}
                                />
                                <button className="px-6 text-[#ff3f6c] font-bold text-sm">Check</button>
                            </div>
                            <p className="text-[12px] text-[#696b79]">Please enter PIN code to check delivery time & Pay on Delivery Availability</p>
                            
                            <ul className="space-y-4 pt-4">
                                <li className="flex items-start gap-4 text-[14px] text-[#282c3f]">
                                    <Truck size={20} className="text-[#696b79]" />
                                    <span>100% Original Products</span>
                                </li>
                                <li className="flex items-start gap-4 text-[14px] text-[#282c3f]">
                                    <RotateCcw size={20} className="text-[#696b79]" />
                                    <span>14 days return & exchange</span>
                                </li>
                                <li className="flex items-start gap-4 text-[14px] text-[#282c3f]">
                                    <ShieldCheck size={20} className="text-[#696b79]" />
                                    <span>Try & Buy might be available</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
