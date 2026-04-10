import { NavLink, Outlet } from 'react-router-dom';
import { LayoutDashboard, Package, ShoppingCart, Users, Settings, LogOut, Bell, Search } from 'lucide-react';

const sidebarLinks = [
  { to: '/', icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
  { to: '/products', icon: <Package size={20} />, label: 'Products' },
  { to: '/orders', icon: <ShoppingCart size={20} />, label: 'Orders' },
  { to: '/customers', icon: <Users size={20} />, label: 'Customers' },
  { to: '/settings', icon: <Settings size={20} />, label: 'Settings' },
];

export default function Layout() {
  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {/* Sidebar */}
      <aside style={{
        width: 240,
        background: '#282c3f',
        display: 'flex',
        flexDirection: 'column',
        position: 'fixed',
        top: 0,
        left: 0,
        bottom: 0,
        zIndex: 50,
      }}>
        <div style={{ padding: '24px 24px 32px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          <h1 style={{ color: '#fff', fontSize: 22, fontWeight: 900, letterSpacing: '-0.5px' }}>
            DRIPLET <span style={{ color: '#ff3f6c', fontSize: 12, fontWeight: 700, marginLeft: 4 }}>ADMIN</span>
          </h1>
        </div>

        <nav style={{ flex: 1, padding: '16px 12px', display: 'flex', flexDirection: 'column', gap: 4 }}>
          {sidebarLinks.map(link => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              style={({ isActive }) => ({
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '12px 16px',
                borderRadius: 4,
                fontSize: 14,
                fontWeight: isActive ? 700 : 500,
                color: isActive ? '#fff' : 'rgba(255,255,255,0.5)',
                background: isActive ? '#ff3f6c' : 'transparent',
                textDecoration: 'none',
                transition: 'all 0.2s',
              })}
            >
              {link.icon}
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div style={{ padding: '16px 12px', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
          <button style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '12px 16px',
            width: '100%',
            border: 'none',
            background: 'transparent',
            color: 'rgba(255,255,255,0.4)',
            fontSize: 14,
            fontWeight: 500,
            cursor: 'pointer',
            borderRadius: 4,
          }}>
            <LogOut size={20} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div style={{ marginLeft: 240, flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Top Bar */}
        <header style={{
          height: 64,
          background: '#fff',
          borderBottom: '1px solid #eaeaec',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 32px',
          position: 'sticky',
          top: 0,
          zIndex: 40,
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            background: '#f5f5f6',
            padding: '8px 16px',
            borderRadius: 4,
            width: 400,
          }}>
            <Search size={16} color="#696b79" />
            <input
              type="text"
              placeholder="Search products, orders, customers..."
              style={{
                border: 'none',
                background: 'transparent',
                outline: 'none',
                fontSize: 14,
                color: '#282c3f',
                width: '100%',
              }}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <button style={{
              position: 'relative',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: '#696b79',
            }}>
              <Bell size={20} />
              <span style={{
                position: 'absolute',
                top: -4,
                right: -4,
                width: 16,
                height: 16,
                background: '#ff3f6c',
                borderRadius: '50%',
                fontSize: 10,
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 700,
              }}>3</span>
            </button>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{
                width: 32,
                height: 32,
                borderRadius: '50%',
                background: '#ff3f6c',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 14,
                fontWeight: 700,
              }}>U</div>
              <span style={{ fontSize: 14, fontWeight: 700, color: '#282c3f' }}>Ujwal</span>
            </div>
          </div>
        </header>

        <main style={{ padding: 32, flex: 1 }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
