import { NavLink, Outlet } from 'react-router-dom';
import { Sparkles, Video, BarChart2, UserCircle, LogOut, Bell, Search } from 'lucide-react';

const links = [
  { to: '/', icon: <Sparkles size={20} />, label: 'Dashboard' },
  { to: '/content', icon: <Video size={20} />, label: 'My Content' },
  { to: '/analytics', icon: <BarChart2 size={20} />, label: 'Analytics' },
];

export default function Layout() {
  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'url("https://www.transparenttextures.com/patterns/cubes.png"), linear-gradient(135deg, #121212 0%, #1a1a2e 100%)' }}>
      <aside style={{
        width: 260, background: 'rgba(20, 20, 20, 0.7)', backdropFilter: 'blur(10px)',
        borderRight: '1px solid rgba(255,255,255,0.1)', display: 'flex', flexDirection: 'column',
        position: 'fixed', top: 0, left: 0, bottom: 0, zIndex: 50,
      }}>
        <div style={{ padding: '32px 24px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
          <h1 style={{ color: '#fff', fontSize: 24, fontWeight: 900, display: 'flex', alignItems: 'center', gap: 8 }}>
            DRIPLET <span style={{ color: '#8b5cf6', fontSize: 13, fontWeight: 700, padding: '2px 8px', background: 'rgba(139, 92, 246, 0.2)', borderRadius: 12 }}>STUDIO</span>
          </h1>
        </div>
        <nav style={{ flex: 1, padding: '24px 16px', display: 'flex', flexDirection: 'column', gap: 8 }}>
          {links.map(l => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} style={({ isActive }) => ({
              display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px',
              borderRadius: 8, fontSize: 15, textDecoration: 'none', transition: 'all 0.3s',
              fontWeight: isActive ? 700 : 500,
              color: isActive ? '#fff' : 'rgba(255,255,255,0.6)',
              background: isActive ? 'linear-gradient(90deg, #8b5cf6 0%, #6d28d9 100%)' : 'transparent',
              boxShadow: isActive ? '0 4px 12px rgba(139, 92, 246, 0.3)' : 'none',
            })}>{l.icon}{l.label}</NavLink>
          ))}
        </nav>
        <div style={{ padding: '24px 16px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <button style={{
            display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px', width: '100%',
            border: 'none', background: 'rgba(255,255,255,0.05)', color: '#fff',
            fontSize: 15, cursor: 'pointer', borderRadius: 8, transition: 'background 0.3s'
          }}><LogOut size={20} /> Logout</button>
        </div>
      </aside>

      <div style={{ marginLeft: 260, flex: 1, display: 'flex', flexDirection: 'column' }}>
        <header style={{
          height: 80, background: 'rgba(18, 18, 18, 0.8)', backdropFilter: 'blur(10px)',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '0 40px', position: 'sticky', top: 0, zIndex: 40,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, background: 'rgba(255,255,255,0.05)', padding: '10px 20px', borderRadius: 24, width: 450, border: '1px solid rgba(255,255,255,0.1)' }}>
            <Search size={18} color="#a0a0a0" />
            <input placeholder="Search your content & insights..." style={{ border: 'none', background: 'transparent', outline: 'none', fontSize: 15, width: '100%', color: '#fff' }} />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
            <button style={{ position: 'relative', background: 'rgba(255,255,255,0.1)', border: 'none', cursor: 'pointer', color: '#fff', width: 40, height: 40, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Bell size={20} />
              <span style={{ position: 'absolute', top: 0, right: 0, width: 12, height: 12, background: '#ff3f6c', borderRadius: '50%', border: '2px solid #121212' }}></span>
            </button>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer' }}>
              <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'linear-gradient(135deg, #8b5cf6, #ff3f6c)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <UserCircle size={28} color="#fff" />
              </div>
              <div>
                <p style={{ fontSize: 16, fontWeight: 700, color: '#fff' }}>Creator #01</p>
                <p style={{ fontSize: 13, color: '#a78bfa' }}>Influencer Tier</p>
              </div>
            </div>
          </div>
        </header>
        <main style={{ padding: 40, flex: 1 }}><Outlet /></main>
      </div>
    </div>
  );
}
