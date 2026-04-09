import { useState, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronLeft, ShieldCheck, Truck, RotateCcw, Share2, Heart, Plus, Minus, Star, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import productsData from '../data/products.json';

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const [quantity, setQuantity] = useState(1);
    const [selectedSize, setSelectedSize] = useState('L');

    const product = useMemo(() => {
        return productsData.find(p => p.id.toString() === id);
    }, [id]);

    if (!product) {
        return (
            <div className="min-h-screen pt-48 flex items-center justify-center bg-white px-6">
                <div className="text-center max-w-md">
                    <div className="w-32 h-32 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-10 text-slate-200">
                        <ShoppingBag size={64} />
                    </div>
                    <h1 className="h2 tracking-ultra-tight mb-4">Product Not Found.</h1>
                    <p className="text-slate-500 font-medium mb-12">The item you are searching for may have been archived or removed from our collection.</p>
                    <Link to="/shop" className="btn-primary w-full py-5 flex items-center justify-center gap-3">
                       Return to Shop <ArrowRight size={20} />
                    </Link>
                </div>
            </div>
        );
    }

    const trustMarkers = [
        { icon: <ShieldCheck size={20} />, label: 'Genuine', desc: '100% Quality' },
        { icon: <Truck size={20} />, label: 'Free Shipping', desc: 'Over ₹1999' },
        { icon: <RotateCcw size={20} />, label: 'Easy Returns', desc: '7-Day Window' }
    ];

    const handleAddToCart = () => {
        addToCart({ ...product, quantity, size: selectedSize });
        navigate('/cart');
    };

    return (
        <div className="min-h-screen bg-white pt-48 pb-32">
            <div className="container-wide">
                
                {/* ELEGANT BREADCRUMBS */}
                <nav className="flex items-center gap-4 mb-20">
                    <Link to="/shop" className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 hover:text-indigo-700 transition-colors flex items-center gap-2">
                        <ChevronLeft size={14} />
                        BACK TO SHOP
                    </Link>
                    <div className="h-4 w-px bg-slate-100"></div>
                    <div className="flex items-center gap-3">
                       <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-800">{product.category}</span>
                       <span className="text-slate-200">/</span>
                       <span className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-700">{product.name}</span>
                    </div>
                </nav>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 xl:gap-24 items-start">
                    
                    {/* IMAGE SECTION - EDITORIAL FEEL */}
                    <div className="lg:col-span-7 space-y-8">
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
                            className="aspect-[4/5] bg-white relative overflow-hidden rounded-[4rem] group cursor-zoom-in"
                        >
                            <img 
                                src={product.image} 
                                alt={product.name} 
                                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
                            />
                            
                            <div className="absolute top-10 left-10 px-6 py-3 glass rounded-full text-[10px] font-black text-slate-900 uppercase tracking-ultra-tight">
                                SEASON 01 DROP
                            </div>

                            <button className="absolute top-10 right-10 w-16 h-16 glass rounded-full flex items-center justify-center text-slate-900 hover:text-red-500 transition-all hover:scale-110 active:scale-95 shadow-xl">
                                <Heart size={24} />
                            </button>
                        </motion.div>

                        <div className="grid grid-cols-4 gap-6 px-4">
                           {[...Array(4)].map((_, i) => (
                             <div key={i} className="aspect-square bg-slate-50 rounded-[2rem] overflow-hidden cursor-pointer hover:border-2 hover:border-indigo-600 transition-all group">
                                <img src={product.image} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700" />
                             </div>
                           ))}
                        </div>
                    </div>

                    {/* CONTENT SECTION - REFINED TYPOGRAPHY */}
                    <div className="lg:col-span-5 space-y-12">
                        <div className="space-y-10">
                            <div>
                               <div className="flex items-center gap-3 mb-6">
                                    <div className="flex text-indigo-700">
                                        {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" strokeWidth={0} />)}
                                    </div>
                                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-ultra-tight">4.9 / 120 VERIFIED REVIEWS</span>
                               </div>
                               <h1 className="h1 tracking-ultra-tight mb-8 leading-[0.9]">{product.name}.</h1>
                               <div className="flex items-end gap-6 pt-4">
                                  <span className="text-6xl font-black text-slate-900 tracking-ultra-tight">₹{product.price}</span>
                                  <span className="text-[10px] font-black text-indigo-700 uppercase tracking-[0.3em] bg- param($m) $m.Value -replace 'blue-', 'indigo-'  px-4 py-2 rounded-full mb-2">Exclusive Price</span>
                               </div>
                            </div>

                            <p className="text-xl text-slate-500 font-medium leading-relaxed">
                               {product.description || "A masterclass in urban utility. Engineered with premium tech-fabrics for Mumbai's climate, featuring our signature oversized silhouette and reinforced stitching for longevity."}
                            </p>

                            <div className="flex items-center gap-10 py-10 border-y border-slate-100">
                               <div className="space-y-2">
                                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Fabrication</p>
                                  <p className="text-sm font-bold text-slate-900">100% Heavyweight Cotton</p>
                               </div>
                               <div className="space-y-2">
                                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Fit Type</p>
                                  <p className="text-sm font-bold text-slate-900">Relaxed Oversized</p>
                               </div>
                            </div>
                        </div>

                        {/* SELECTORS */}
                        <div className="space-y-12">
                            {/* SIZE SELECTOR */}
                            <div className="space-y-6">
                                <div className="flex justify-between items-center">
                                   <label className="text-[10px] font-black text-slate-900 uppercase tracking-ultra-tight">Select Silhouette Size</label>
                                   <button className="text-[10px] font-black text-indigo-700 uppercase tracking-ultra-tight hover:underline">Size Chart +</button>
                                </div>
                                <div className="grid grid-cols-4 gap-4">
                                    {['S', 'M', 'L', 'XL'].map(size => (
                                        <button 
                                            key={size}
                                            onClick={() => setSelectedSize(size)}
                                            className={`py-5 rounded-2xl font-black text-sm transition-all border ${
                                                selectedSize === size 
                                                ? 'bg-slate-900 text-white border-slate-900 shadow-2xl scale-105' 
                                                : 'bg-white text-slate-900 border-slate-100 hover:border-slate-300'
                                            }`}
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* CTAS */}
                            <div className="space-y-6 pt-4">
                                <div className="flex gap-4">
                                    <div className="flex items-center bg-slate-50 rounded-2xl p-1.5 border border-slate-100">
                                        <button 
                                            onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                            className="w-12 h-14 flex items-center justify-center text-slate-400 hover:text-slate-900 transition-colors"
                                        ><Minus size={20} /></button>
                                        <span className="w-12 text-center font-black text-slate-900 text-xl">{quantity}</span>
                                        <button 
                                            onClick={() => setQuantity(quantity + 1)}
                                            className="w-12 h-14 flex items-center justify-center text-slate-400 hover:text-slate-900 transition-colors"
                                        ><Plus size={20} /></button>
                                    </div>
                                    <button 
                                        onClick={handleAddToCart}
                                        className="btn-primary flex-1 py-5 text-lg flex items-center justify-center gap-3 active:scale-95"
                                    >
                                        <ShoppingBag size={22} /> Add To Bag
                                    </button>
                                </div>
                                <button className="w-full py-5 text-slate-400 font-black text-[10px] uppercase tracking-[0.3em] border border-slate-100 rounded-2xl hover:bg-slate-50 transition-all flex items-center justify-center gap-3">
                                   <Share2 size={16} /> SHARE THIS DROP
                                </button>
                            </div>
                        </div>

                        {/* PREMIUM TRUST MARKERS */}
                        <div className="grid grid-cols-3 gap-8 p-10 bg-slate-50 rounded-[3rem]">
                           {trustMarkers.map((m, i) => (
                               <div key={i} className="flex flex-col items-center text-center gap-4">
                                   <div className="w-12 h-12 bg-white text-indigo-700 rounded-[1.2rem] flex items-center justify-center shadow-premium">
                                       {m.icon}
                                   </div>
                                   <div className="space-y-1">
                                       <p className="text-[10px] font-black text-slate-900 uppercase tracking-widest">{m.label}</p>
                                       <p className="text-[8px] text-slate-400 font-bold uppercase tracking-widest opacity-80">{m.desc}</p>
                                   </div>
                               </div>
                           ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
