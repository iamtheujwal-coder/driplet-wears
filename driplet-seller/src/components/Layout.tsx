import { NavLink, Outlet } from 'react-router-dom';
import { LayoutDashboard, Package, ShoppingCart, Wallet, UserCircle, LogOut, Bell, Search } from 'lucide-react';

const links = [
  { to: '/', icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
  { to: '/products', icon: <Package size={20} />, label: 'My Products' },
  { to: '/orders', icon: <ShoppingCart size={20} />, label: 'Orders' },
  { to: '/earnings', icon: <Wallet size={20} />, label: 'Earnings' },
  { to: '/profile', icon: <UserCircle size={20} />, label: 'Profile' },
];

export default function Layout() {
  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <aside style={{
        width: 240, background: '#1a1d2e', display: 'flex', flexDirection: 'column',
        position: 'fixed', top: 0, left: 0, bottom: 0, zIndex: 50,
      }}>
        <div style={{ padding: '24px 24px 32px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          <h1 style={{ color: '#fff', fontSize: 22, fontWeight: 900 }}>
            DRIPLET <span style={{ color: '#ff905a', fontSize: 12, fontWeight: 700, marginLeft: 4 }}>SELLER</span>
          </h1>
        </div>
        <nav style={{ flex: 1, padding: '16px 12px', display: 'flex', flexDirection: 'column', gap: 4 }}>
          {links.map(l => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} style={({ isActive }) => ({
              display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px',
              borderRadius: 4, fontSize: 14, textDecoration: 'none', transition: 'all 0.2s',
              fontWeight: isActive ? 700 : 500,
              color: isActive ? '#fff' : 'rgba(255,255,255,0.45)',
              background: isActive ? '#ff905a' : 'transparent',
            })}>{l.icon}{l.label}</NavLink>
          ))}
        </nav>
        <div style={{ padding: '16px 12px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <button style={{
            display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', width: '100%',
            border: 'none', background: 'transparent', color: 'rgba(255,255,255,0.35)',
            fontSize: 14, cursor: 'pointer', borderRadius: 4,
          }}><LogOut size={20} />Logout</button>
        </div>
      </aside>

      <div style={{ marginLeft: 240, flex: 1, display: 'flex', flexDirection: 'column' }}>
        <header style={{
          height: 64, background: '#fff', borderBottom: '1px solid #eaeaec',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '0 32px', position: 'sticky', top: 0, zIndex: 40,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, background: '#f5f5f6', padding: '8px 16px', borderRadius: 4, width: 400 }}>
            <Search size={16} color="#696b79" />
            <input placeholder="Search your products & orders..." style={{ border: 'none', background: 'transparent', outline: 'none', fontSize: 14, width: '100%' }} />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <button style={{ position: 'relative', background: 'none', border: 'none', cursor: 'pointer', color: '#696b79' }}>
              <Bell size={20} />
              <span style={{ position: 'absolute', top: -4, right: -4, width: 16, height: 16, background: '#ff905a', borderRadius: '50%', fontSize: 10, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>2</span>
            </button>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 32, height: 32, borderRadius: '50%', background: '#ff905a', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 700 }}>S</div>
              <span style={{ fontSize: 14, fontWeight: 700 }}>Seller Hub</span>
            </div>
          </div>
        </header>
        <main style={{ padding: 32, flex: 1 }}><Outlet /></main>
      </div>
    </div>
  );
}
