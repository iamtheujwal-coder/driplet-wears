import { Eye, Truck } from 'lucide-react';

const orders = [
  { id: 'DRP-77291', product: 'Oversized Black Tee', qty: 2, buyer: 'Rahul S.', total: 1798, status: 'To Ship', date: '09 Apr' },
  { id: 'DRP-77290', product: 'Drip Hoodie', qty: 1, buyer: 'Priya P.', total: 1899, status: 'Shipped', date: '08 Apr' },
  { id: 'DRP-77289', product: 'Graphic Anime Tee', qty: 1, buyer: 'Amit K.', total: 999, status: 'Delivered', date: '07 Apr' },
  { id: 'DRP-77288', product: 'Street Cargo Pants', qty: 1, buyer: 'Sneha G.', total: 2299, status: 'Delivered', date: '06 Apr' },
  { id: 'DRP-77287', product: 'Oversized Black Tee', qty: 3, buyer: 'Vikram S.', total: 2697, status: 'Return Requested', date: '05 Apr' },
];

const statusColor: Record<string, string> = {
  'To Ship': '#ff905a', 'Shipped': '#3b82f6', 'Delivered': '#03a685', 'Return Requested': '#ff3f6c',
};

const card: React.CSSProperties = { background: '#fff', border: '1px solid #eaeaec', borderRadius: 4, padding: 24 };

export default function MyOrders() {
  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 24, fontWeight: 900 }}>Orders</h1>
        <p style={{ fontSize: 14, color: '#696b79', marginTop: 4 }}>Manage and fulfill your orders</p>
      </div>

      {/* Quick Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
        {[
          { label: 'To Ship', value: '3', color: '#ff905a' },
          { label: 'Shipped', value: '5', color: '#3b82f6' },
          { label: 'Delivered', value: '42', color: '#03a685' },
          { label: 'Returns', value: '1', color: '#ff3f6c' },
        ].map((s, i) => (
          <div key={i} style={{ ...card, borderLeft: `4px solid ${s.color}` }}>
            <p style={{ fontSize: 12, color: '#696b79', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1 }}>{s.label}</p>
            <p style={{ fontSize: 28, fontWeight: 900, marginTop: 8 }}>{s.value}</p>
          </div>
        ))}
      </div>

      <div style={card}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #eaeaec' }}>
              {['Order ID', 'Product', 'Qty', 'Buyer', 'Total', 'Status', 'Date', ''].map(h => (
                <th key={h} style={{ textAlign: 'left', padding: '12px 16px', fontSize: 12, color: '#696b79', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {orders.map(o => (
              <tr key={o.id} style={{ borderBottom: '1px solid #f5f5f6' }}>
                <td style={{ padding: 16, fontSize: 14, fontWeight: 700, fontFamily: 'monospace' }}>{o.id}</td>
                <td style={{ padding: 16, fontSize: 14 }}>{o.product}</td>
                <td style={{ padding: 16, fontSize: 14 }}>{o.qty}</td>
                <td style={{ padding: 16, fontSize: 14 }}>{o.buyer}</td>
                <td style={{ padding: 16, fontSize: 14, fontWeight: 700 }}>₹{o.total}</td>
                <td style={{ padding: 16 }}>
                  <span style={{ fontSize: 12, fontWeight: 700, padding: '4px 12px', borderRadius: 12, background: `${statusColor[o.status]}15`, color: statusColor[o.status] }}>{o.status}</span>
                </td>
                <td style={{ padding: 16, fontSize: 13, color: '#696b79' }}>{o.date}</td>
                <td style={{ padding: 16, display: 'flex', gap: 8 }}>
                  {o.status === 'To Ship' && (
                    <button style={{ display: 'flex', alignItems: 'center', gap: 4, background: '#ff905a', color: '#fff', border: 'none', padding: '6px 12px', borderRadius: 4, fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>
                      <Truck size={14} /> Ship
                    </button>
                  )}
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
