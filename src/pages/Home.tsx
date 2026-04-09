import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const Home = () => {
  const categories = [
    { name: 'Men', img: 'https://images.unsplash.com/photo-1490367532201-b9bc1dc483f6?auto=format&fit=crop&q=80&w=400', path: '/shop?cat=men' },
    { name: 'Women', img: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=400', path: '/shop?cat=women' },
    { name: 'Kids', img: 'https://images.unsplash.com/photo-1519273085735-867721840003?auto=format&fit=crop&q=80&w=400', path: '/shop?cat=kids' },
    { name: 'Home', img: 'https://images.unsplash.com/photo-1513519245088-0e12902e35ca?auto=format&fit=crop&q=80&w=400', path: '/shop?cat=home' },
    { name: 'Beauty', img: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=400', path: '/shop?cat=beauty' },
    { name: 'Footwear', img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=400', path: '/shop?cat=footwear' },
  ];

  const coupons = [
    { title: 'FLAT ₹200 OFF', subtitle: 'On your first order', code: 'NEW200' },
    { title: 'FREE SHIPPING', subtitle: 'On all prepaid orders', code: 'FREESHIP' },
  ];

  return (
    <div className="bg-white pt-20">
      {/* Hero Banner Carousel (Simplified to one main banner) */}
      <section className="relative w-full aspect-[21/9] md:aspect-[3/1] overflow-hidden">
        <Link to="/shop">
          <img 
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=90&w=2000" 
            alt="Main Banner" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/10 flex flex-col justify-center items-start px-[10%]">
             <h2 className="text-white text-3xl md:text-6xl font-black mb-4 drop-shadow-lg">SEASON SALE</h2>
             <p className="text-white text-lg md:text-2xl font-bold mb-8 drop-shadow-md">UP TO 70% OFF</p>
             <button className="bg-white text-[#282c3f] px-8 py-3 font-bold rounded-sm uppercase tracking-wider hover:bg-[#f5f5f6] transition-all">
                Shop Now
             </button>
          </div>
        </Link>
      </section>

      {/* Categories Grid */}
      <section className="py-12 px-4 max-w-[1400px] mx-auto">
        <h3 className="text-[24px] font-bold text-[#282c3f] uppercase tracking-widest text-center mb-10">Shop by Category</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6">
          {categories.map((cat) => (
            <Link key={cat.name} to={cat.path} className="group text-center">
              <div className="aspect-square rounded-full overflow-hidden mb-4 border-2 border-transparent group-hover:border-[#ff3f6c] transition-all overflow-hidden shadow-sm">
                <img src={cat.img} alt={cat.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              <span className="text-[14px] font-bold text-[#282c3f] uppercase">{cat.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Promotional Coupons */}
      <section className="bg-[#f5f5f6] py-12">
         <div className="max-w-[1200px] mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8">
            {coupons.map((coupon, i) => (
              <div key={i} className="bg-white p-8 border-2 border-dashed border-[#ff3f6c]/30 flex justify-between items-center rounded-sm shadow-sm hover:shadow-md transition-all">
                 <div>
                    <h4 className="text-[20px] font-black text-[#ff3f6c]">{coupon.title}</h4>
                    <p className="text-[14px] text-[#696b79]">{coupon.subtitle}</p>
                 </div>
                 <div className="bg-[#f5f5f6] px-4 py-2 border border-[#eaeaec] font-mono font-bold text-[#282c3f]">
                    {coupon.code}
                 </div>
              </div>
            ))}
         </div>
      </section>

      {/* Deal of the Day */}
      <section className="py-20 px-4 max-w-[1400px] mx-auto">
         <div className="flex items-center justify-between mb-10 pb-4 border-b border-[#eaeaec]">
            <h3 className="text-[24px] font-black text-[#282c3f] uppercase tracking-widest">Deal of the Day</h3>
            <Link to="/shop" className="text-[#ff3f6c] font-bold uppercase text-[14px] flex items-center gap-2 hover:underline">
               View All <ArrowRight size={16} />
            </Link>
         </div>
         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
            {/* Using placeholders to represent high-impact deals */}
            {[1, 2, 3, 4, 5].map((i) => (
              <Link key={i} to="/shop" className="group block h-full">
                 <div className="aspect-[3/4] overflow-hidden mb-4 shadow-sm group-hover:shadow-lg transition-all">
                    <img 
                      src={`https://images.unsplash.com/photo-${1530000000000 + i}?auto=format&fit=crop&q=80&w=600`} 
                      alt="Deal product" 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                 </div>
                 <div className="px-1">
                    <h4 className="text-[14px] font-bold text-[#282c3f] uppercase truncate">Premium Designer Wear</h4>
                    <p className="text-[12px] text-[#696b79] mb-2">Min. 50% Off</p>
                    <span className="text-[16px] font-bold text-[#ff3f6c]">Shop Now</span>
                 </div>
              </Link>
            ))}
         </div>
      </section>

      {/* Grand Brand Discounts */}
      <section className="py-20 bg-[#fff5f6]">
         <div className="max-w-[1400px] mx-auto px-4">
            <h3 className="text-[28px] font-black text-[#282c3f] text-center uppercase tracking-widest mb-16">Grand Brands at Grand Discounts</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
               {[1, 2, 3, 4, 5, 6].map((i) => (
                 <div key={i} className="bg-white p-6 text-center cursor-pointer hover:shadow-xl transition-shadow border border-[#ff3f6c]/5">
                    <div className="h-12 flex items-center justify-center mb-6">
                       <span className="text-xl font-black text-[#282c3f] uppercase italic tracking-tighter">BRAND {i}</span>
                    </div>
                    <p className="text-[18px] font-bold text-[#ff3f6c]">MIN 40% OFF</p>
                 </div>
               ))}
            </div>
         </div>
      </section>

      {/* App Promo */}
      <section className="py-24 px-4 bg-white text-center">
         <div className="max-w-2xl mx-auto space-y-8">
            <h2 className="text-[40px] font-black text-[#282c3f] leading-tight">THE DRIPLET APP</h2>
            <p className="text-[18px] text-[#696b79]">Level up your shopping experience. Track orders, get early access, and enjoy special mobile-only offers.</p>
            <div className="flex flex-wrap justify-center gap-6 pt-4">
               <img src="https://constant.myntassets.com/web/assets/img/80cc4d35-d333-4dec-b770-2401d69421391532342741453-google_play.png" alt="Google Play" className="h-14 cursor-pointer" />
               <img src="https://constant.myntassets.com/web/assets/img/bc5e1ad5-728e-4284-8288-7ad397a3a4741532342741444-apple_store.png" alt="Apple Store" className="h-14 cursor-pointer" />
            </div>
         </div>
      </section>
    </div>
  );
};

export default Home;
