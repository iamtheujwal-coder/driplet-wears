import blogData from '../data/blog.json';

const Blog = () => {
  const featuredPost = blogData[0];
  const gridPosts = blogData.slice(1);

  return (
    <div className="min-h-screen bg-[#f5f5f6] pt-32 pb-20">
      <div className="max-w-[1100px] mx-auto px-4">
        
        <div className="text-center mb-16">
          <h1 className="text-[36px] font-bold text-[#282c3f] tracking-tight mb-2">The Style Guide</h1>
          <p className="text-[16px] text-[#696b79]">Stay updated with the latest trends and fashion news from Driplet.</p>
        </div>

        {/* Featured Post */}
        {featuredPost && (
          <div className="bg-white rounded-sm shadow-sm border border-[#eaeaec] overflow-hidden flex flex-col md:flex-row mb-16 group hover:shadow-md transition-shadow">
            <div className="w-full md:w-3/5 aspect-[16/9] overflow-hidden">
               <img src={featuredPost.image} alt={featuredPost.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="p-8 md:p-12 flex-1 flex flex-col justify-center space-y-6">
               <span className="text-[#ff3f6c] text-[12px] font-bold uppercase tracking-widest">{featuredPost.category}</span>
               <h2 className="text-[28px] font-bold text-[#282c3f] leading-tight">{featuredPost.title}</h2>
               <p className="text-[#535766] text-[16px] leading-relaxed line-clamp-3">{featuredPost.excerpt}</p>
               <div className="pt-4 flex items-center justify-between">
                  <span className="text-[12px] text-[#696b79]">{featuredPost.date}</span>
                  <button className="text-[#ff3f6c] font-bold text-[14px] uppercase border-b-2 border-transparent hover:border-[#ff3f6c] transition-all">Read More</button>
               </div>
            </div>
          </div>
        )}

        {/* Grid Posts */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {gridPosts.map((post) => (
            <div key={post.id} className="bg-white rounded-sm shadow-sm border border-[#eaeaec] overflow-hidden group hover:shadow-md transition-shadow flex flex-col">
              <div className="aspect-[4/3] overflow-hidden">
                 <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="p-6 space-y-4 flex-1 flex flex-col">
                <span className="text-[#ff3f6c] text-[10px] font-bold uppercase tracking-widest">{post.category}</span>
                <h3 className="text-[18px] font-bold text-[#282c3f] leading-tight flex-1">{post.title}</h3>
                <p className="text-[#696b79] text-[14px] leading-relaxed line-clamp-2">{post.excerpt}</p>
                <div className="pt-4 flex justify-between items-center text-[12px] text-[#282c3f]/50">
                  <span>{post.date}</span>
                  <button className="text-[#ff3f6c] font-bold uppercase">Read</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;
