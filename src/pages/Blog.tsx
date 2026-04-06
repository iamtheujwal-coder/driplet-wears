import { motion } from 'framer-motion';
import { ArrowUpRight, Grid, List, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import blogData from '../data/blog.json';

const Blog = () => {
  const featuredPost = blogData[0];
  const gridPosts = blogData.slice(1);

  return (
    <div className="min-h-screen bg-[var(--noir-bg)] pt-32 pb-24">
      <div className="container">
        {/* Header - Terminal Style */}
        <div className="relative mb-32 overflow-hidden py-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="flex flex-col md:flex-row md:items-end md:justify-between gap-12"
          >
            <div className="space-y-6">
                <span className="text-[var(--noir-secondary)] font-bold tracking-[0.5em] text-[10px] mb-6 block uppercase flex items-center gap-3">
                   <div className="w-1.5 h-1.5 bg-[var(--noir-secondary)] animate-pulse"></div> INTEL_REPORTS // SYSTEM_LOGS
                </span>
                <h1 className="text-7xl md:text-9xl font-black tracking-tighter uppercase leading-none italic text-transparent stroke-noir">
                   SYSTEM: <span className="text-[var(--noir-on-surface)] not-italic underline decoration-[var(--noir-primary)] decoration-4 underline-offset-8">LOGS.</span>
                </h1>
            </div>
            
            <div className="flex gap-8 pb-4">
                <div className="flex flex-col items-end gap-2 pr-8 border-r border-zinc-900">
                    <span className="text-[9px] font-black text-zinc-600 tracking-widest uppercase">BROWSE_MODE</span>
                    <div className="flex gap-4 text-white/20">
                        <Grid size={16} className="text-[var(--noir-primary)] cursor-pointer" />
                        <List size={16} className="hover:text-white transition-colors cursor-pointer" />
                    </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                    <span className="text-[9px] font-black text-zinc-600 tracking-widest uppercase">SEARCH_QUEARY</span>
                    <Search size={18} className="text-zinc-500 hover:text-[var(--noir-primary)] transition-colors cursor-pointer" />
                </div>
            </div>
          </motion.div>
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
            <div className="glass-card overflow-hidden flex flex-col lg:flex-row items-center gap-0 lg:gap-16 p-0 lg:p-12">
               <div className="w-full lg:w-1/2 aspect-video lg:aspect-[4/5] overflow-hidden rounded-[var(--radius)]">
                  <img 
                    src={featuredPost.image} 
                    alt={featuredPost.title} 
                    className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000 scale-105 group-hover:scale-100"
                  />
               </div>
               
               <div className="w-full lg:w-1/2 p-12 lg:p-0 space-y-12">
                  <div className="space-y-6">
                    <div className="flex items-center gap-6">
                        <span className="text-[9px] font-black tracking-[0.5em] text-[var(--noir-primary)] uppercase bg-[var(--noir-primary)]/10 px-4 py-2 rounded-full">PINNED_INTEL</span>
                        <span className="text-xs font-bold tracking-[0.3em] text-zinc-600 uppercase italic">{featuredPost.date}</span>
                    </div>
                    <h2 className="text-5xl lg:text-7xl font-black tracking-tighter uppercase leading-none italic group-hover:text-[var(--noir-primary)] transition-all duration-700">
                        {featuredPost.title}
                    </h2>
                  </div>
                  
                  <p className="text-sm text-zinc-400 font-bold tracking-[0.2em] uppercase leading-loose opacity-80 italic max-w-xl">
                    {featuredPost.excerpt}
                  </p>
                  
                  <div className="pt-8">
                     <Link to="/blog" className="btn-primary group flex items-center gap-4 w-fit">
                        READ_FULL_REPORT <ArrowUpRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                     </Link>
                  </div>
               </div>
            </div>
            
            {/* Background Decorative Text */}
            <div className="absolute -left-20 top-1/2 -translate-y-1/2 text-[15vw] font-black text-white/2 uppercase italic tracking-tighter -z-10 select-none hidden lg:block">FEATURED</div>
          </motion.section>
        )}

        {/* Categories Chips */}
        <div className="mb-24 flex flex-wrap gap-6 justify-center lg:justify-start">
            {['ALL_REPORTS', 'CULTURE', 'DROPS', 'SYSTEM_UPDATES', 'TECH_SPECS'].map((cat, i) => (
                <button 
                  key={cat}
                  className={`text-[9px] font-black tracking-[0.4em] px-8 py-3 rounded-full border transition-all ${
                    i === 0 
                    ? 'bg-[var(--noir-primary)] border-[var(--noir-primary)] text-white shadow-lg shadow-[var(--noir-primary)]/20' 
                    : 'bg-transparent border-zinc-900 text-zinc-500 hover:border-zinc-700 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
            ))}
        </div>

        {/* Regular Posts Grid - Irregular Heights */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {gridPosts.map((post, i) => (
            <motion.article 
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="group glass-card p-6 space-y-8 flex flex-col relative overflow-hidden"
            >
              <div className="aspect-[4/3] overflow-hidden rounded-[var(--radius)] bg-[var(--noir-surface)]">
                  <img 
                      src={post.image} 
                      alt={post.title} 
                      className="w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000 group-hover:scale-110"
                  />
              </div>
              
              <div className="flex-grow space-y-6">
                  <div className="flex justify-between items-center">
                    <span className="text-[9px] font-black tracking-[0.4em] text-[var(--noir-primary)] uppercase">{post.category}</span>
                    <span className="text-[10px] font-bold text-zinc-700 italic">{post.date}</span>
                  </div>
                  <h3 className="text-2xl font-black tracking-tighter uppercase leading-none italic group-hover:text-[var(--noir-on-surface)] transition-all">
                      {post.title}
                  </h3>
                  <p className="text-[10px] text-zinc-500 font-bold tracking-[0.2em] uppercase leading-relaxed opacity-70 group-hover:opacity-100 transition-all italic h-12 overflow-hidden line-clamp-2">
                     {post.excerpt}
                  </p>
              </div>
              
              <div className="pt-6 border-t border-zinc-900/50">
                  <Link to="/blog" className="flex items-center gap-3 text-[9px] font-black tracking-[0.4em] uppercase text-zinc-500 hover:text-[var(--noir-primary)] transition-all group/link">
                      OPEN_LOG <ArrowUpRight size={14} className="group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
                  </Link>
              </div>
              
              {/* Decorative ID */}
              <div className="absolute right-4 bottom-4 text-[8px] font-black text-zinc-800 opacity-20">LOG_v.0{post.id}</div>
            </motion.article>
          ))}
        </div>

        {/* Load More Protocol */}
        <div className="mt-32 flex flex-col items-center gap-12">
            <div className="w-[1px] h-32 bg-gradient-to-b from-transparent to-zinc-800"></div>
            <button className="text-[10px] font-black tracking-[0.6em] uppercase text-zinc-500 hover:text-[var(--noir-primary)] transition-all relative group">
                <span className="relative z-10">LOAD_OLDER_LOGS</span>
                <div className="absolute -bottom-2 inset-x-0 h-[1px] bg-[var(--noir-primary)] scale-x-0 group-hover:scale-x-100 transition-transform origin-center"></div>
            </button>
        </div>
      </div>
    </div>
  );
};

export default Blog;
