import { Play, Heart, MessageCircle, Share2, TrendingUp } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const viewData = [
  { day: 'Mon', views: 4200 }, { day: 'Tue', views: 5800 }, { day: 'Wed', views: 3100 },
  { day: 'Thu', views: 8400 }, { day: 'Fri', views: 12200 }, { day: 'Sat', views: 15600 },
  { day: 'Sun', views: 18200 },
];

const card = { background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 12, padding: 24, backdropFilter: 'blur(10px)' };

export default function Dashboard() {
  return (
    <div>
      <div style={{ marginBottom: 40, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: 32, fontWeight: 900, color: '#fff' }}>Welcome back, Creator!</h1>
          <p style={{ fontSize: 16, color: '#a0a0a0', marginTop: 4 }}>Here's your latest content performance</p>
        </div>
        <button style={{ background: 'linear-gradient(90deg, #8b5cf6, #6d28d9)', color: '#fff', border: 'none', padding: '12px 24px', borderRadius: 8, fontSize: 15, fontWeight: 700, cursor: 'pointer', boxShadow: '0 4px 12px rgba(139, 92, 246, 0.4)', display: 'flex', alignItems: 'center', gap: 8 }}>
          <Play size={18} fill="#fff" /> Upload New Video
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20, marginBottom: 40 }}>
        {[
          { label: 'Total Views', value: '1.2M', icon: <Play size={24} />, color: '#8b5cf6' },
          { label: 'Likes', value: '342K', icon: <Heart size={24} />, color: '#ff3f6c' },
          { label: 'Comments', value: '45.1K', icon: <MessageCircle size={24} />, color: '#3b82f6' },
          { label: 'Shares', value: '18.9K', icon: <Share2 size={24} />, color: '#10b981' },
        ].map((s, i) => (
          <div key={i} style={{ ...card, borderTop: `4px solid ${s.color}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
              <div style={{ width: 48, height: 48, borderRadius: 12, background: `${s.color}20`, color: s.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{s.icon}</div>
              <span style={{ fontSize: 13, fontWeight: 700, padding: '4px 10px', background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', borderRadius: 20, display: 'flex', alignItems: 'center', gap: 4 }}><TrendingUp size={14} /> +12%</span>
            </div>
            <p style={{ fontSize: 36, fontWeight: 900, color: '#fff' }}>{s.value}</p>
            <p style={{ fontSize: 14, color: '#a0a0a0', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1, marginTop: 4 }}>{s.label}</p>
          </div>
        ))}
      </div>

      <div style={{ ...card, padding: 32 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
          <h3 style={{ fontSize: 20, fontWeight: 800, color: '#fff' }}>Weekly Viewership</h3>
          <select style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: '8px 16px', borderRadius: 6, outline: 'none' }}>
            <option>Last 7 Days</option>
            <option>Last 30 Days</option>
          </select>
        </div>
        <ResponsiveContainer width="100%" height={350}>
          <AreaChart data={viewData}>
            <defs>
              <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
            <XAxis dataKey="day" fontSize={14} tick={{ fill: '#a0a0a0' }} axisLine={false} tickLine={false} />
            <YAxis fontSize={14} tick={{ fill: '#a0a0a0' }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ background: '#1e1e1e', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, color: '#fff' }} />
            <Area type="monotone" dataKey="views" stroke="#8b5cf6" strokeWidth={4} fill="url(#colorViews)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
