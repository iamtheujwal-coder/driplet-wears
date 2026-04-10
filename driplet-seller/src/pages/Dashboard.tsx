import { TrendingUp, ShoppingBag, Package, Wallet, AlertCircle } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const salesData = [
  { day: '01', sales: 4200 }, { day: '05', sales: 6800 }, { day: '10', sales: 5100 },
  { day: '15', sales: 8400 }, { day: '20', sales: 7200 }, { day: '25', sales: 9600 },
  { day: '30', sales: 11200 },
];

const pendingActions = [
  { text: '3 orders need to be shipped', type: 'urgent' },
  { text: '2 products are low on stock', type: 'warning' },
  { text: 'Payment of ₹12,400 will be released tomorrow', type: 'info' },
];

const card: React.CSSProperties = { background: '#fff', border: '1px solid #eaeaec', borderRadius: 4, padding: 24 };

export default function Dashboard() {
  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 24, fontWeight: 900 }}>Seller Dashboard</h1>
        <p style={{ fontSize: 14, color: '#696b79', marginTop: 4 }}>Overview of your store performance</p>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 32 }}>
        {[
          { label: 'Monthly Sales', value: '₹52,400', change: '+18%', icon: <TrendingUp size={20} /> },
          { label: 'Active Listings', value: '24', change: '+2', icon: <Package size={20} /> },
          { label: 'Orders Today', value: '7', change: '+3', icon: <ShoppingBag size={20} /> },
          { label: 'Balance', value: '₹12,400', change: 'Due tomorrow', icon: <Wallet size={20} /> },
        ].map((s, i) => (
          <div key={i} style={card}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
              <div style={{ width: 40, height: 40, borderRadius: 8, background: '#fff3e6', color: '#ff905a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{s.icon}</div>
              <span style={{ fontSize: 12, fontWeight: 700, color: '#03a685' }}>{s.change}</span>
            </div>
            <p style={{ fontSize: 28, fontWeight: 900 }}>{s.value}</p>
            <p style={{ fontSize: 12, color: '#696b79', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1, marginTop: 4 }}>{s.label}</p>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 16 }}>
        {/* Sales Chart */}
        <div style={card}>
          <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 24 }}>Sales This Month</h3>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={salesData}>
              <defs>
                <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ff905a" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#ff905a" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="day" fontSize={12} tick={{ fill: '#696b79' }} />
              <YAxis fontSize={12} tick={{ fill: '#696b79' }} />
              <Tooltip />
              <Area type="monotone" dataKey="sales" stroke="#ff905a" strokeWidth={2} fill="url(#colorSales)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Pending Actions */}
        <div style={card}>
          <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 24 }}>Pending Actions</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {pendingActions.map((a, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: 12, padding: 16, borderRadius: 4,
                background: a.type === 'urgent' ? '#feeef2' : a.type === 'warning' ? '#fff3e6' : '#e8f5e9',
              }}>
                <AlertCircle size={18} color={a.type === 'urgent' ? '#ff3f6c' : a.type === 'warning' ? '#ff905a' : '#03a685'} />
                <span style={{ fontSize: 14, color: '#282c3f', fontWeight: 600 }}>{a.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
