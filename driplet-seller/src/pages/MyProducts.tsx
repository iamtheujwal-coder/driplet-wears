import { Plus, Edit, Trash2, Eye } from 'lucide-react';

const products = [
  { id: 1, name: 'Oversized Black Tee', sku: 'SEL-001', price: 899, stock: 45, views: 1240, orders: 32, status: 'Active' },
  { id: 2, name: 'Graphic Anime Tee', sku: 'SEL-002', price: 999, stock: 12, views: 890, orders: 18, status: 'Active' },
  { id: 3, name: 'Drip Hoodie', sku: 'SEL-003', price: 1899, stock: 3, views: 2100, orders: 45, status: 'Low Stock' },
  { id: 4, name: 'Minimal White Tee', sku: 'SEL-004', price: 799, stock: 0, views: 560, orders: 8, status: 'Out of Stock' },
];

const card: React.CSSProperties = { background: '#fff', border: '1px solid #eaeaec', borderRadius: 4, padding: 24 };
const statusColor: Record<string, string> = { 'Active': '#03a685', 'Low Stock': '#ff905a', 'Out of Stock': '#ff3f6c' };

export default function MyProducts() {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 900 }}>My Products</h1>
          <p style={{ fontSize: 14, color: '#696b79', marginTop: 4 }}>{products.length} products listed</p>
        </div>
        <button style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#ff905a', color: '#fff', border: 'none', padding: '10px 24px', borderRadius: 4, fontSize: 14, fontWeight: 700, cursor: 'pointer', textTransform: 'uppercase', letterSpacing: 1 }}>
          <Plus size={18} /> Add Product
        </button>
      </div>

      <div style={card}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #eaeaec' }}>
              {['Product', 'SKU', 'Price', 'Stock', 'Views', 'Orders', 'Status', 'Actions'].map(h => (
                <th key={h} style={{ textAlign: 'left', padding: '12px 16px', fontSize: 12, color: '#696b79', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {products.map(p => (
              <tr key={p.id} style={{ borderBottom: '1px solid #f5f5f6' }}>
                <td style={{ padding: 16, fontSize: 14, fontWeight: 700 }}>{p.name}</td>
                <td style={{ padding: 16, fontSize: 13, color: '#696b79', fontFamily: 'monospace' }}>{p.sku}</td>
                <td style={{ padding: 16, fontSize: 14, fontWeight: 700 }}>₹{p.price}</td>
                <td style={{ padding: 16, fontSize: 14, fontWeight: 700, color: p.stock <= 5 ? '#ff3f6c' : '#282c3f' }}>{p.stock}</td>
                <td style={{ padding: 16, fontSize: 14, color: '#696b79' }}>{p.views}</td>
                <td style={{ padding: 16, fontSize: 14, fontWeight: 700 }}>{p.orders}</td>
                <td style={{ padding: 16 }}>
                  <span style={{ fontSize: 12, fontWeight: 700, padding: '4px 12px', borderRadius: 12, background: `${statusColor[p.status]}15`, color: statusColor[p.status] }}>{p.status}</span>
                </td>
                <td style={{ padding: 16, display: 'flex', gap: 8 }}>
                  <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#696b79' }}><Eye size={16} /></button>
                  <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#696b79' }}><Edit size={16} /></button>
                  <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#ff3f6c' }}><Trash2 size={16} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
