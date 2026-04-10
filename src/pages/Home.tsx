import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  const topCategories = [
    { name: 'Men', img: 'https://images.unsplash.com/photo-1490367532201-b9bc1dc483f6?auto=format&fit=crop&q=80&w=200', path: '/shop?cat=men' },
    { name: 'Women', img: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=200', path: '/shop?cat=women' },
    { name: 'Kids', img: 'https://images.unsplash.com/photo-1519273085735-867721840003?auto=format&fit=crop&q=80&w=200', path: '/shop?cat=kids' },
    { name: 'Home', img: 'https://images.unsplash.com/photo-1513519245088-0e12902e35ca?auto=format&fit=crop&q=80&w=200', path: '/shop?cat=home' },
    { name: 'Beauty', img: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=200', path: '/shop?cat=beauty' },
    { name: 'Bags', img: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80&w=200', path: '/shop?cat=bags' },
    { name: 'Watches', img: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=200', path: '/shop?cat=watches' },
    { name: 'Jewelry', img: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=200', path: '/shop?cat=jewelry' },
  ];

  return (
    <div className="bg-white pt-[80px] w-full overflow-x-hidden">
      
      {/* 1. Top Circular Nav (Myntra style) */}
      <section className="py-6 px-4 md:px-10 overflow-x-auto whitespace-nowrap scrollbar-hide">
        <div className="max-w-[1600px] mx-auto flex items-center justify-between gap-6 md:gap-12">
           {topCategories.map(cat => (
              <Link key={cat.name} to={cat.path} className="flex flex-col items-center gap-2 group shrink-0">
                <div className="w-[60px] h-[60px] md:w-[80px] md:h-[80px] rounded-full overflow-hidden border border-transparent group-hover:border-[#ff3f6c] transition-all">
                  <img src={cat.img} alt={cat.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                </div>
                <span className="text-[12px] md:text-[14px] font-[700] text-[#282c3f] tracking-tight">{cat.name}</span>
              </Link>
           ))}
        </div>
      </section>

      {/* 2. Main Hero Banner */}
      <section className="md:px-10 py-1 md:py-4 max-w-[1600px] mx-auto">
        <Link to="/shop" className="block relative aspect-[4/5] md:aspect-[3/1] rounded-none md:rounded-sm overflow-hidden">
           <img 
            src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e12?auto=format&fit=crop&q=90&w=2000" 
            alt="End of Reason Sale" 
            className="w-full h-full object-cover object-[70%_top] md:object-center"
           />
           <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-black/80 md:from-black/40 to-transparent flex flex-col justify-end md:justify-center px-6 md:px-[5%] pb-12 md:pb-0 text-white">
              <h2 className="text-[10vw] md:text-[4vw] font-[900] leading-none tracking-tighter uppercase mb-2">END OF<br className="md:hidden"/> SEASON SALE</h2>
              <p className="text-[4vw] md:text-[2vw] font-[700] mb-6">40-70% OFF + FREE SHIPPING</p>
              <button className="w-full md:w-fit bg-white text-[#282c3f] px-8 py-4 md:py-3 font-bold text-sm tracking-widest uppercase hover:bg-[#ff3f6c] hover:text-white transition-all shadow-lg text-center">
                Explore Now
              </button>
           </div>
        </Link>
      </section>

      {/* 3. Medal Worthy Brands / Deals */}
      <section className="py-8 md:py-12 px-2 md:px-10 max-w-[1600px] mx-auto">
        <h3 className="text-[18px] md:text-[28px] font-[900] text-[#3e4152] uppercase tracking-[0.1em] md:tracking-[0.2em] text-center mb-8 md:mb-12">DEAL OF THE DAY</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-1 md:gap-6 bg-[#eaeaec] md:bg-transparent border border-[#eaeaec] md:border-none p-1 md:p-0">
           {[
             { brand: 'NIKE', tag: 'MIN. 40% OFF', img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600' },
             { brand: 'LEVIS', tag: 'UP TO 50% OFF', img: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=600' },
             { brand: 'ADIDAS', tag: 'FLAT 30% OFF', img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600' },
             { brand: 'PUMA', tag: 'MIN. 60% OFF', img: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=600' },
             { brand: 'ZARA', tag: 'SEASON SPECIAL', img: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=600' },
           ].map((deal, i) => (
             <Link key={i} to="/shop" className="group flex flex-col bg-white hover:shadow-xl transition-shadow overflow-hidden">
                <div className="aspect-[3/4] overflow-hidden">
                   <img src={deal.img} alt={deal.brand} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="p-3 md:p-6 text-center border-t border-[#f5f5f6]">
                   <h4 className="text-[14px] md:text-[16px] font-[900] text-[#282c3f] tracking-tight">{deal.brand}</h4>
                   <p className="text-[12px] md:text-[14px] font-[700] text-[#ff3f6c] mt-0.5 md:mt-1">{deal.tag}</p>
                   <p className="hidden md:block text-[12px] text-[#696b79] mt-2 uppercase font-bold tracking-widest">+ EXTRA OFF</p>
                </div>
             </Link>
           ))}
        </div>
      </section>

      {/* 4. Best of Myntra Exclusive Banners */}
      <section className="py-12 bg-white px-4 md:px-10 max-w-[1600px] mx-auto">
         <h3 className="text-[20px] md:text-[28px] font-[900] text-[#3e4152] uppercase tracking-[0.2em] text-center mb-12">GRAND BRANDS AT GRAND DISCOUNTS</h3>
         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link to="/shop" className="relative h-[250px] overflow-hidden rounded-sm group">
               <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
               <div className="absolute inset-0 bg-black/30 flex flex-col justify-center items-center text-white p-8">
                  <span className="text-sm font-bold tracking-[0.3em] uppercase mb-4">The Denim Hub</span>
                  <h4 className="text-4xl font-black mb-4 italic">JACK & JONES</h4>
                  <span className="bg-white text-[#282c3f] px-6 py-2 font-bold text-sm tracking-widest uppercase">Min. 50% Off</span>
               </div>
            </Link>
            <Link to="/shop" className="relative h-[250px] overflow-hidden rounded-sm group">
               <img src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=1200" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
               <div className="absolute inset-0 bg-black/30 flex flex-col justify-center items-center text-white p-8">
                  <span className="text-sm font-bold tracking-[0.3em] uppercase mb-4">Street Style</span>
                  <h4 className="text-4xl font-black mb-4 italic">ROADSIDE</h4>
                  <span className="bg-white text-[#282c3f] px-6 py-2 font-bold text-sm tracking-widest uppercase">Flat 60% Off</span>
               </div>
            </Link>
         </div>
      </section>

      {/* 5. Categories to Bag Strip */}
      <section className="py-20 px-4 md:px-10 max-w-[1600px] mx-auto">
         <h3 className="text-[20px] md:text-[28px] font-[900] text-[#3e4152] uppercase tracking-[0.2em] text-center mb-12">CATEGORIES TO BAG</h3>
           <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6">
           {[
             { name: 'T-Shirts', img: 'https://images.unsplash.com/photo-1521572163474-6c643e53408b?auto=format&fit=crop&w=400' },
             { name: 'Jeans', img: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=400' },
             { name: 'Jackets', img: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=400' },
             { name: 'Dresses', img: 'https://images.unsplash.com/photo-1515347619152-cadbf3ebe9c5?auto=format&fit=crop&w=400' },
             { name: 'Sneakers', img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400' },
             { name: 'Hoodies', img: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=400' }
           ].map((cat, i) => (
             <Link key={i} to="/shop" className="flex flex-col items-center gap-2 md:gap-4 group">
                <div className="w-full aspect-square overflow-hidden bg-[#f5f5f6] rounded-sm transform group-hover:scale-95 transition-transform duration-300">
                  <img src={cat.img} className="w-full h-full object-cover" alt={cat.name} />
                </div>
                <div className="text-center">
                  <h4 className="text-[14px] md:text-[16px] font-black text-[#282c3f] uppercase tracking-tight italic">{cat.name}</h4>
                  <p className="text-[12px] md:text-[14px] text-[#ff3f6c] font-bold">40-80% OFF</p>
                </div>
             </Link>
           ))}
        </div>
      </section>

      {/* 6. Professional App Footer Section */}
      <section className="py-24 px-4 bg-[#f5f5f7] border-t border-[#eaeaec]">
         <div className="max-w-[1200px] mx-auto flex flex-col items-center text-center gap-8">
            <h2 className="text-[32px] md:text-[48px] font-[900] text-[#282c3f] tracking-tighter uppercase leading-none">EXPERIENCE THE DRIPLET APP ON MOBILE</h2>
            <div className="flex flex-wrap justify-center gap-8 pt-4">
              <a href="#" className="hover:scale-105 transition-transform">
                <img src="https://constant.myntassets.com/web/assets/img/80cc4d35-d333-4dec-b770-2401d69421391532342741453-google_play.png" className="h-[45px] md:h-[60px]" alt="Play Store" />
              </a>
              <a href="#" className="hover:scale-105 transition-transform">
                <img src="https://constant.myntassets.com/web/assets/img/bc5e1ad5-728e-4284-8288-7ad397a3a4741532342741444-apple_store.png" className="h-[45px] md:h-[60px]" alt="App Store" />
              </a>
            </div>
            <div className="flex gap-12 mt-12 grayscale opacity-40">
               <span className="text-[12px] font-black tracking-[0.4em] uppercase">100% Genuine</span>
               <span className="text-[12px] font-black tracking-[0.4em] uppercase">Easy Returns</span>
               <span className="text-[12px] font-black tracking-[0.4em] uppercase">Secure Payments</span>
            </div>
         </div>
      </section>

    </div>
  );
};

export default Home;
