import { TrendingUp, TrendingDown, ShoppingBag, Users, Package, IndianRupee } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const revenueData = [
  { month: 'Jan', revenue: 42000 }, { month: 'Feb', revenue: 53000 },
  { month: 'Mar', revenue: 61000 }, { month: 'Apr', revenue: 48000 },
  { month: 'May', revenue: 72000 }, { month: 'Jun', revenue: 89000 },
  { month: 'Jul', revenue: 95000 },
];

const orderData = [
  { day: 'Mon', orders: 24 }, { day: 'Tue', orders: 31 },
  { day: 'Wed', orders: 18 }, { day: 'Thu', orders: 42 },
  { day: 'Fri', orders: 56 }, { day: 'Sat', orders: 67 },
  { day: 'Sun', orders: 45 },
];

const recentOrders = [
  { id: 'DRP-77291', customer: 'Rahul Sharma', amount: 2499, status: 'Delivered', date: '09 Apr' },
  { id: 'DRP-77290', customer: 'Priya Patel', amount: 4899, status: 'Shipped', date: '09 Apr' },
  { id: 'DRP-77289', customer: 'Amit Kumar', amount: 1299, status: 'Processing', date: '08 Apr' },
  { id: 'DRP-77288', customer: 'Sneha Gupta', amount: 3599, status: 'Pending', date: '08 Apr' },
  { id: 'DRP-77287', customer: 'Vikram Singh', amount: 899, status: 'Delivered', date: '07 Apr' },
];

const topProducts = [
  { name: 'Oversized Black Tee', sold: 142, revenue: '₹1,27,658' },
  { name: 'Drip Hoodie', sold: 89, revenue: '₹1,69,011' },
  { name: 'Street Cargo Pants', sold: 76, revenue: '₹1,74,724' },
  { name: 'Graphic Anime Tee', sold: 64, revenue: '₹63,936' },
];

const statusColor: Record<string, string> = {
  'Delivered': '#03a685',
  'Shipped': '#3b82f6',
  'Processing': '#ff905a',
  'Pending': '#696b79',
};

const cardStyle: React.CSSProperties = {
  background: '#fff',
  border: '1px solid #eaeaec',
  borderRadius: 4,
  padding: 24,
};

export default function Dashboard() {
  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 24, fontWeight: 900, color: '#282c3f' }}>Dashboard</h1>
        <p style={{ fontSize: 14, color: '#696b79', marginTop: 4 }}>Welcome back, Ujwal. Here's what's happening today.</p>
      </div>

      {/* Stats Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 32 }}>
        {[
          { label: 'Total Revenue', value: '₹4,60,000', change: '+12.5%', up: true, icon: <IndianRupee size={20} /> },
          { label: 'Total Orders', value: '1,247', change: '+8.2%', up: true, icon: <ShoppingBag size={20} /> },
          { label: 'Total Products', value: '68', change: '+3', up: true, icon: <Package size={20} /> },
          { label: 'Total Customers', value: '892', change: '+24', up: true, icon: <Users size={20} /> },
        ].map((stat, i) => (
          <div key={i} style={cardStyle}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
              <div style={{
                width: 40, height: 40, borderRadius: 8,
                background: '#feeef2', color: '#ff3f6c',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>{stat.icon}</div>
              <div style={{
                display: 'flex', alignItems: 'center', gap: 4,
                color: stat.up ? '#03a685' : '#ff3f6c', fontSize: 12, fontWeight: 700,
              }}>
                {stat.up ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                {stat.change}
              </div>
            </div>
            <p style={{ fontSize: 28, fontWeight: 900, color: '#282c3f' }}>{stat.value}</p>
            <p style={{ fontSize: 12, color: '#696b79', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1, marginTop: 4 }}>{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 16, marginBottom: 32 }}>
        <div style={cardStyle}>
          <h3 style={{ fontSize: 16, fontWeight: 700, color: '#282c3f', marginBottom: 24 }}>Revenue Overview</h3>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ff3f6c" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#ff3f6c" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" fontSize={12} tick={{ fill: '#696b79' }} />
              <YAxis fontSize={12} tick={{ fill: '#696b79' }} />
              <Tooltip />
              <Area type="monotone" dataKey="revenue" stroke="#ff3f6c" strokeWidth={2} fill="url(#colorRevenue)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div style={cardStyle}>
          <h3 style={{ fontSize: 16, fontWeight: 700, color: '#282c3f', marginBottom: 24 }}>Orders This Week</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={orderData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="day" fontSize={12} tick={{ fill: '#696b79' }} />
              <YAxis fontSize={12} tick={{ fill: '#696b79' }} />
              <Tooltip />
              <Bar dataKey="orders" fill="#ff3f6c" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom Row */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 16 }}>
        {/* Recent Orders */}
        <div style={cardStyle}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: '#282c3f' }}>Recent Orders</h3>
            <a href="/orders" style={{ fontSize: 13, color: '#ff3f6c', fontWeight: 700, textDecoration: 'none' }}>View All</a>
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #eaeaec' }}>
                {['Order ID', 'Customer', 'Amount', 'Status', 'Date'].map(h => (
                  <th key={h} style={{ textAlign: 'left', padding: '8px 12px', fontSize: 12, color: '#696b79', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {recentOrders.map(order => (
                <tr key={order.id} style={{ borderBottom: '1px solid #f5f5f6' }}>
                  <td style={{ padding: '12px', fontSize: 14, fontWeight: 700, color: '#282c3f' }}>{order.id}</td>
                  <td style={{ padding: '12px', fontSize: 14, color: '#282c3f' }}>{order.customer}</td>
                  <td style={{ padding: '12px', fontSize: 14, fontWeight: 700, color: '#282c3f' }}>₹{order.amount}</td>
                  <td style={{ padding: '12px' }}>
                    <span style={{
                      fontSize: 12, fontWeight: 700, padding: '4px 12px', borderRadius: 12,
                      background: `${statusColor[order.status]}15`,
                      color: statusColor[order.status],
                    }}>{order.status}</span>
                  </td>
                  <td style={{ padding: '12px', fontSize: 13, color: '#696b79' }}>{order.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Top Products */}
        <div style={cardStyle}>
          <h3 style={{ fontSize: 16, fontWeight: 700, color: '#282c3f', marginBottom: 20 }}>Top Products</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {topProducts.map((product, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid #f5f5f6' }}>
                <div>
                  <p style={{ fontSize: 14, fontWeight: 700, color: '#282c3f' }}>{product.name}</p>
                  <p style={{ fontSize: 12, color: '#696b79' }}>{product.sold} units sold</p>
                </div>
                <span style={{ fontSize: 14, fontWeight: 700, color: '#03a685' }}>{product.revenue}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
