import { motion } from 'framer-motion';
import { MoveUpRight, Zap, Activity } from 'lucide-react';
import blogData from '../data/blog.json';

const Blog = () => {
  const featuredPost = blogData[0];
  const gridPosts = blogData.slice(1);

  return (
    <div className="min-h-screen bg-white pt-48 pb-32">
      <div className="container-wide">
        {/* BLOG_HEADER_INDUSTRIAL */}
        <div className="mb-24 flex flex-col md:flex-row justify-between items-end border-b-4 border-black pb-12 gap-8 relative overflow-hidden">
           <div className="absolute -top-10 -right-20 text-[20vw] font-black text-stone-50 select-none pointer-events-none italic opacity-50">
              INTEL
           </div>
           
           <motion.div
             initial={{ opacity: 0, x: -30 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ duration: 0.8 }}
             className="relative z-10"
           >
             <div className="flex items-center gap-4 mb-4">
                <span className="mono font-black text-[10px] tracking-[0.4em] text-red-600 uppercase">SYS_LOGGING_v4.02</span>
                <div className="h-[1px] w-12 bg-stone-200"></div>
             </div>
             <h1 className="h1 lowercase tracking-[-0.08em]">/ system_intel <span className="text-stone-200">[{blogData.length}]</span></h1>
           </motion.div>
           
           <div className="flex items-center gap-8 mono text-[9px] font-black tracking-[0.2em] text-stone-300 uppercase italic relative z-10 bg-white pl-4">
              <div className="flex items-center gap-2">
                 <div className="w-1.5 h-1.5 bg-red-600 rounded-full animate-ping"></div>
                 UPLINK_STABLE
              </div>
              <span className="text-stone-100">|</span>
              <span>NODE: MUMBAI_SECTOR_07</span>
           </div>
        </div>

        {/* Featured Post - Editorial Impact */}
        {featuredPost && (
          <motion.section 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="mb-48 relative group"
          >
            <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24 relative z-10">
               <div className="w-full lg:w-3/5 aspect-video lg:aspect-[16/9] overflow-hidden border-2 border-black shadow-industrial-lg group-hover:shadow-industrial-red transition-all duration-700">
                  <img 
                    src={featuredPost.image} 
                    alt={featuredPost.title} 
                    className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-105"
                  />
                  <div className="absolute top-8 left-8 bg-black text-white px-6 py-2 mono text-[10px] font-black tracking-[0.4em] transform -rotate-2">
                    PINNED_ASSET
                  </div>
               </div>
               
               <div className="w-full lg:w-2/5 space-y-12">
                  <div className="space-y-6">
                    <div className="flex items-center gap-6">
                        <Zap size={16} className="text-red-600" />
                        <span className="mono text-[11px] font-black tracking-[0.3em] text-black uppercase italic">{featuredPost.date}</span>
                    </div>
                    <h2 className="text-5xl lg:text-7xl font-black tracking-tighter uppercase leading-[0.85] italic group-hover:text-red-600 transition-all duration-700">
                        {featuredPost.title}
                    </h2>
                  </div>
                  
                  <p className="mono text-[10px] text-stone-400 font-black tracking-[0.15em] uppercase leading-loose italic max-w-xl">
                    {featuredPost.excerpt}
                  </p>
                  
                  <div className="pt-8">
                     <button className="btn-flagship group">
                        READ_FULL_MANIFEST <MoveUpRight size={20} className="ml-4 group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform" />
                     </button>
                  </div>
               </div>
            </div>
          </motion.section>
        )}

        {/* Regular Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
          {gridPosts.map((post, i) => (
            <motion.article 
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group flex flex-col space-y-8"
            >
              <div className="aspect-[4/3] overflow-hidden border-2 border-transparent group-hover:border-black shadow-industrial-sm group-hover:shadow-industrial transition-all duration-500 relative">
                  <img 
                      src={post.image} 
                      alt={post.title} 
                      className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-110"
                  />
                  <div className="absolute bottom-4 left-4 bg-white px-3 py-1 mono text-[8px] font-black tracking-widest border border-black shadow-sm">
                    {post.category.toUpperCase()}
                  </div>
              </div>
              
              <div className="space-y-6 px-2">
                  <div className="flex justify-between items-center opacity-30 group-hover:opacity-100 transition-opacity">
                    <span className="mono text-[8px] font-black tracking-[0.4em] text-stone-400">UID: 0x{post.id}00X</span>
                    <span className="mono text-[9px] font-bold text-stone-300 italic">{post.date}</span>
                  </div>
                  <h3 className="text-3xl font-black tracking-tighter uppercase leading-none italic group-hover:text-red-600 transition-all cursor-pointer">
                      {post.title}
                  </h3>
                  <p className="mono text-[9.5px] text-stone-400 font-bold tracking-[0.1em] uppercase leading-relaxed line-clamp-3 italic">
                     {post.excerpt}
                  </p>
              </div>
              
              <div className="pt-6 border-t border-black/5 px-2">
                  <button className="flex items-center gap-3 mono text-[10px] font-black tracking-[0.3em] uppercase text-stone-300 hover:text-black transition-all group/link">
                      ACCESS_LOG <MoveUpRight size={14} className="group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
                  </button>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Load More Protocol */}
        <div className="mt-40 pt-16 border-t-4 border-black flex flex-col items-center gap-12 relative">
            <div className="absolute -top-4 bg-white px-8 mono text-[10px] font-black tracking-[0.5em] text-stone-200 italic">END_OF_INTEL_STREAM</div>
            
            <button className="bg-white text-black px-16 py-8 mono font-black text-[13px] tracking-[0.4em] border-2 border-black hover:bg-black hover:text-white transition-all shadow-industrial flex items-center gap-6 group">
                RECOVER_ARCHIVED_LOGS <Activity size={20} className="text-stone-300 group-hover:text-red-500 transition-colors" />
            </button>
        </div>
      </div>
    </div>
  );
};

export default Blog;
