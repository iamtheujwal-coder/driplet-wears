import { ArrowRight, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const blogPosts = [
  {
    id: 1,
    title: 'Top 10 Summer Fashion Trends for 2026',
    excerpt: 'From oversized linen to vibrant prints — here\'s what\'s dominating the fashion scene this summer.',
    image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=800',
    date: 'Apr 5, 2026',
    category: 'Trends',
    readTime: '5 min read',
  },
  {
    id: 2,
    title: 'How to Style Sneakers with Formals',
    excerpt: 'The sneaker-formal combo is no longer taboo. Learn how to nail the look for work and beyond.',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800',
    date: 'Apr 2, 2026',
    category: 'Style Tips',
    readTime: '4 min read',
  },
  {
    id: 3,
    title: 'Sustainable Fashion: A Beginner\'s Guide',
    excerpt: 'Making conscious choices doesn\'t mean compromising on style. Here\'s how to start.',
    image: 'https://images.unsplash.com/photo-1558171813-4c088753af8f?auto=format&fit=crop&w=800',
    date: 'Mar 28, 2026',
    category: 'Sustainability',
    readTime: '6 min read',
  },
  {
    id: 4,
    title: 'The Ultimate Guide to Monsoon Dressing',
    excerpt: 'Stay dry, stay stylish. Our picks for waterproof fabrics and rain-proof outfits.',
    image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=800',
    date: 'Mar 20, 2026',
    category: 'Seasonal',
    readTime: '4 min read',
  },
  {
    id: 5,
    title: 'Accessorize Like a Pro: Watches Edition',
    excerpt: 'From minimalist dials to chunky chronographs — find the perfect wrist companion.',
    image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=800',
    date: 'Mar 15, 2026',
    category: 'Accessories',
    readTime: '3 min read',
  },
  {
    id: 6,
    title: 'Building the Perfect Capsule Wardrobe',
    excerpt: '15 essential pieces that work for every occasion — from office to weekend.',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800',
    date: 'Mar 10, 2026',
    category: 'Wardrobe',
    readTime: '7 min read',
  },
];

const Blog = () => {
  return (
    <div className="min-h-screen bg-[#f5f5f6] pt-[100px] pb-20">
      
      {/* Hero */}
      <div className="bg-white py-16 mb-8">
        <div className="max-w-[1200px] mx-auto px-4 md:px-10">
          <div className="flex items-center gap-2 mb-4">
            <h1 className="text-[32px] md:text-[40px] font-[900] text-[#282c3f] uppercase tracking-tight">Driplet Studio</h1>
            <span className="bg-[#ff3f6c] text-white text-[10px] font-bold px-2 py-0.5 rounded-sm uppercase">New</span>
          </div>
          <p className="text-[16px] text-[#696b79] max-w-2xl">
            Your daily dose of fashion inspiration, style tips, and trend reports.
          </p>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-4 md:px-10">
        
        {/* Featured Post */}
        <div className="bg-white border border-[#eaeaec] overflow-hidden mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="aspect-[4/3] md:aspect-auto overflow-hidden">
              <img src={blogPosts[0].image} alt={blogPosts[0].title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="p-8 md:p-12 flex flex-col justify-center">
              <span className="text-[12px] font-bold text-[#ff3f6c] uppercase tracking-[0.2em] mb-4">{blogPosts[0].category}</span>
              <h2 className="text-[24px] font-[900] text-[#282c3f] mb-4 leading-tight">{blogPosts[0].title}</h2>
              <p className="text-[14px] text-[#696b79] mb-6 leading-relaxed">{blogPosts[0].excerpt}</p>
              <div className="flex items-center gap-4 text-[12px] text-[#696b79]">
                <span>{blogPosts[0].date}</span>
                <span className="flex items-center gap-1"><Clock size={12} /> {blogPosts[0].readTime}</span>
              </div>
              <Link to="/shop" className="mt-8 text-[#ff3f6c] font-bold text-[14px] uppercase flex items-center gap-2 hover:underline w-fit">
                Read More <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPosts.slice(1).map(post => (
            <div key={post.id} className="bg-white border border-[#eaeaec] overflow-hidden hover:shadow-md transition-shadow cursor-pointer group">
              <div className="aspect-[16/10] overflow-hidden">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="p-6 space-y-3">
                <span className="text-[11px] font-bold text-[#ff3f6c] uppercase tracking-[0.2em]">{post.category}</span>
                <h3 className="text-[16px] font-bold text-[#282c3f] leading-tight">{post.title}</h3>
                <p className="text-[14px] text-[#696b79] leading-relaxed line-clamp-2">{post.excerpt}</p>
                <div className="flex items-center gap-4 text-[12px] text-[#696b79] pt-2 border-t border-[#f5f5f6]">
                  <span>{post.date}</span>
                  <span className="flex items-center gap-1"><Clock size={12} /> {post.readTime}</span>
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
