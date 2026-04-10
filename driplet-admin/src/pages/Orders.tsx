import { Search, Eye, Download } from 'lucide-react';

const orders = [
  { id: 'DRP-77291', customer: 'Rahul Sharma', email: 'rahul@gmail.com', items: 3, total: 4299, status: 'Delivered', payment: 'Prepaid', date: '09 Apr 2026' },
  { id: 'DRP-77290', customer: 'Priya Patel', email: 'priya@gmail.com', items: 1, total: 1899, status: 'Shipped', payment: 'Prepaid', date: '09 Apr 2026' },
  { id: 'DRP-77289', customer: 'Amit Kumar', email: 'amit@yahoo.com', items: 2, total: 1698, status: 'Processing', payment: 'COD', date: '08 Apr 2026' },
  { id: 'DRP-77288', customer: 'Sneha Gupta', email: 'sneha@gmail.com', items: 4, total: 5896, status: 'Pending', payment: 'Prepaid', date: '08 Apr 2026' },
  { id: 'DRP-77287', customer: 'Vikram Singh', email: 'vikram@outlook.com', items: 1, total: 899, status: 'Delivered', payment: 'Prepaid', date: '07 Apr 2026' },
  { id: 'DRP-77286', customer: 'Anjali Reddy', email: 'anjali@gmail.com', items: 2, total: 2698, status: 'Cancelled', payment: 'Prepaid', date: '07 Apr 2026' },
  { id: 'DRP-77285', customer: 'Karan Malhotra', email: 'karan@gmail.com', items: 1, total: 2299, status: 'Delivered', payment: 'COD', date: '06 Apr 2026' },
];

const statusColor: Record<string, string> = {
  'Delivered': '#03a685', 'Shipped': '#3b82f6', 'Processing': '#ff905a',
  'Pending': '#696b79', 'Cancelled': '#ff3f6c',
};

const card: React.CSSProperties = { background: '#fff', border: '1px solid #eaeaec', borderRadius: 4, padding: 24 };

export default function Orders() {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 900, color: '#282c3f' }}>Orders</h1>
          <p style={{ fontSize: 14, color: '#696b79', marginTop: 4 }}>{orders.length} total orders</p>
        </div>
        <button style={{
          display: 'flex', alignItems: 'center', gap: 8,
          background: '#fff', color: '#282c3f', border: '1px solid #d4d5d9',
          padding: '10px 24px', borderRadius: 4, fontSize: 14, fontWeight: 700,
          cursor: 'pointer',
        }}>
          <Download size={18} /> Export CSV
        </button>
      </div>

      {/* Status Tabs */}
      <div style={{ display: 'flex', gap: 4, marginBottom: 16 }}>
        {['All', 'Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'].map((tab, i) => (
          <button key={tab} style={{
            padding: '8px 20px', borderRadius: 4, fontSize: 13, fontWeight: 700,
            border: 'none', cursor: 'pointer',
            background: i === 0 ? '#282c3f' : '#fff',
            color: i === 0 ? '#fff' : '#696b79',
          }}>{tab}</button>
        ))}
      </div>

      {/* Filters */}
      <div style={{ ...card, marginBottom: 16, display: 'flex', gap: 16, alignItems: 'center', padding: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#f5f5f6', padding: '8px 16px', borderRadius: 4, flex: 1 }}>
          <Search size={16} color="#696b79" />
          <input placeholder="Search by Order ID or Customer..." style={{ border: 'none', background: 'transparent', outline: 'none', fontSize: 14, width: '100%' }} />
        </div>
        <select style={{ border: '1px solid #eaeaec', padding: '8px 16px', borderRadius: 4, fontSize: 14, outline: 'none' }}>
          <option>All Payment</option>
          <option>Prepaid</option>
          <option>COD</option>
        </select>
      </div>

      {/* Table */}
      <div style={card}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #eaeaec' }}>
              {['Order ID', 'Customer', 'Items', 'Total', 'Status', 'Payment', 'Date', ''].map(h => (
                <th key={h} style={{ textAlign: 'left', padding: '12px 16px', fontSize: 12, color: '#696b79', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {orders.map(o => (
              <tr key={o.id} style={{ borderBottom: '1px solid #f5f5f6' }}>
                <td style={{ padding: '16px', fontSize: 14, fontWeight: 700, color: '#282c3f', fontFamily: 'monospace' }}>{o.id}</td>
                <td style={{ padding: '16px' }}>
                  <p style={{ fontSize: 14, fontWeight: 700, color: '#282c3f' }}>{o.customer}</p>
                  <p style={{ fontSize: 12, color: '#696b79' }}>{o.email}</p>
                </td>
                <td style={{ padding: '16px', fontSize: 14, color: '#282c3f' }}>{o.items}</td>
                <td style={{ padding: '16px', fontSize: 14, fontWeight: 700, color: '#282c3f' }}>₹{o.total}</td>
                <td style={{ padding: '16px' }}>
                  <span style={{
                    fontSize: 12, fontWeight: 700, padding: '4px 12px', borderRadius: 12,
                    background: `${statusColor[o.status]}15`, color: statusColor[o.status],
                  }}>{o.status}</span>
                </td>
                <td style={{ padding: '16px', fontSize: 13, color: '#282c3f' }}>{o.payment}</td>
                <td style={{ padding: '16px', fontSize: 13, color: '#696b79' }}>{o.date}</td>
                <td style={{ padding: '16px' }}>
                  <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#696b79' }}><Eye size={16} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
