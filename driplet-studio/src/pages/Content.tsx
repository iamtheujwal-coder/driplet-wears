import { Play, Heart, MessageCircle, MoreVertical } from 'lucide-react';

const videos = [
  { id: 1, title: 'Summer Streetwear Lookbook', views: '124K', likes: '12K', comments: 450, date: '08 Apr 2026', duration: '0:45', thumbnail: 'https://images.unsplash.com/photo-1550614000-4b95d4662d5b?auto=format&fit=crop&q=80&w=400' },
  { id: 2, title: 'How to style Oversized Tees', views: '340K', likes: '45K', comments: 1200, date: '05 Apr 2026', duration: '1:00', thumbnail: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=400' },
  { id: 3, title: 'GRWM: Techwear Edition', views: '89K', likes: '8.4K', comments: 320, date: '02 Apr 2026', duration: '0:55', thumbnail: 'https://images.unsplash.com/photo-1582214402636-fa24726fe7ee?auto=format&fit=crop&q=80&w=400' },
  { id: 4, title: 'Sneaker Collection 2026', views: '550K', likes: '76K', comments: 2100, date: '28 Mar 2026', duration: '1:30', thumbnail: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=400' },
  { id: 5, title: 'Styling the Driplet Varsity', views: '210K', likes: '18K', comments: 890, date: '20 Mar 2026', duration: '0:30', thumbnail: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=400' },
];

export default function Content() {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 40 }}>
        <div>
          <h1 style={{ fontSize: 32, fontWeight: 900, color: '#fff' }}>My Content</h1>
          <p style={{ fontSize: 16, color: '#a0a0a0', marginTop: 4 }}>Manage your videos and shorts</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
        {videos.map(v => (
          <div key={v.id} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 16, overflow: 'hidden', backdropFilter: 'blur(10px)', transition: 'transform 0.3s', cursor: 'pointer' }}>
            <div style={{ height: 220, position: 'relative', background: `url(${v.thumbnail}) center/cover no-repeat` }}>
              <div style={{ position: 'absolute', bottom: 12, right: 12, background: 'rgba(0,0,0,0.7)', color: '#fff', fontSize: 13, fontWeight: 700, padding: '4px 8px', borderRadius: 6 }}>{v.duration}</div>
            </div>
            <div style={{ padding: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                <h3 style={{ fontSize: 18, fontWeight: 800, color: '#fff', lineHeight: 1.3 }}>{v.title}</h3>
                <button style={{ background: 'none', border: 'none', color: '#a0a0a0', cursor: 'pointer' }}><MoreVertical size={20} /></button>
              </div>
              <p style={{ fontSize: 13, color: '#a0a0a0', marginBottom: 20 }}>Uploaded on {v.date}</p>
              
              <div style={{ display: 'flex', gap: 20, paddingTop: 16, borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 14, color: '#fff', fontWeight: 600 }}><Play size={16} color="#8b5cf6" /> {v.views}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 14, color: '#fff', fontWeight: 600 }}><Heart size={16} color="#ff3f6c" /> {v.likes}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 14, color: '#fff', fontWeight: 600 }}><MessageCircle size={16} color="#3b82f6" /> {v.comments}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
