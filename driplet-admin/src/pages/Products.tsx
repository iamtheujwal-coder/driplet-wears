import { Plus, Search, Edit, Trash2, Eye } from 'lucide-react';

const products = [
  { id: 1, name: 'Oversized Black Tee', sku: 'DRP-001', category: 'T-shirts', price: 899, stock: 142, status: 'Active', image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=100' },
  { id: 2, name: 'Graphic Anime Tee', sku: 'DRP-002', category: 'T-shirts', price: 999, stock: 89, status: 'Active', image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=100' },
  { id: 3, name: 'Drip Hoodie', sku: 'DRP-003', category: 'Hoodies', price: 1899, stock: 34, status: 'Active', image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=100' },
  { id: 4, name: 'Minimal White Tee', sku: 'DRP-004', category: 'T-shirts', price: 799, stock: 0, status: 'Out of Stock', image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=100' },
  { id: 5, name: 'Street Cargo Pants', sku: 'DRP-005', category: 'Bottoms', price: 2299, stock: 56, status: 'Active', image: 'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=100' },
  { id: 6, name: 'Driplet Logo Cap', sku: 'DRP-006', category: 'Accessories', price: 599, stock: 203, status: 'Active', image: 'https://images.unsplash.com/photo-1576850738804-2ec5099ca14b?w=100' },
];

const card: React.CSSProperties = { background: '#fff', border: '1px solid #eaeaec', borderRadius: 4, padding: 24 };

export default function Products() {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 900, color: '#282c3f' }}>Products</h1>
          <p style={{ fontSize: 14, color: '#696b79', marginTop: 4 }}>{products.length} products in catalog</p>
        </div>
        <button style={{
          display: 'flex', alignItems: 'center', gap: 8,
          background: '#ff3f6c', color: '#fff', border: 'none',
          padding: '10px 24px', borderRadius: 4, fontSize: 14, fontWeight: 700,
          cursor: 'pointer', textTransform: 'uppercase', letterSpacing: 1,
        }}>
          <Plus size={18} /> Add Product
        </button>
      </div>

      {/* Filters */}
      <div style={{ ...card, marginBottom: 16, display: 'flex', gap: 16, alignItems: 'center', padding: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#f5f5f6', padding: '8px 16px', borderRadius: 4, flex: 1 }}>
          <Search size={16} color="#696b79" />
          <input placeholder="Search products..." style={{ border: 'none', background: 'transparent', outline: 'none', fontSize: 14, width: '100%' }} />
        </div>
        <select style={{ border: '1px solid #eaeaec', padding: '8px 16px', borderRadius: 4, fontSize: 14, color: '#282c3f', outline: 'none' }}>
          <option>All Categories</option>
          <option>T-shirts</option>
          <option>Hoodies</option>
          <option>Bottoms</option>
          <option>Accessories</option>
        </select>
        <select style={{ border: '1px solid #eaeaec', padding: '8px 16px', borderRadius: 4, fontSize: 14, color: '#282c3f', outline: 'none' }}>
          <option>All Status</option>
          <option>Active</option>
          <option>Out of Stock</option>
        </select>
      </div>

      {/* Table */}
      <div style={card}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #eaeaec' }}>
              {['Product', 'SKU', 'Category', 'Price', 'Stock', 'Status', 'Actions'].map(h => (
                <th key={h} style={{ textAlign: 'left', padding: '12px 16px', fontSize: 12, color: '#696b79', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {products.map(p => (
              <tr key={p.id} style={{ borderBottom: '1px solid #f5f5f6' }}>
                <td style={{ padding: '16px', display: 'flex', alignItems: 'center', gap: 12 }}>
                  <img src={p.image} alt="" style={{ width: 40, height: 50, objectFit: 'cover', borderRadius: 2 }} />
                  <span style={{ fontSize: 14, fontWeight: 700, color: '#282c3f' }}>{p.name}</span>
                </td>
                <td style={{ padding: '16px', fontSize: 13, color: '#696b79', fontFamily: 'monospace' }}>{p.sku}</td>
                <td style={{ padding: '16px', fontSize: 14, color: '#282c3f' }}>{p.category}</td>
                <td style={{ padding: '16px', fontSize: 14, fontWeight: 700, color: '#282c3f' }}>₹{p.price}</td>
                <td style={{ padding: '16px', fontSize: 14, color: p.stock === 0 ? '#ff3f6c' : '#282c3f', fontWeight: 700 }}>{p.stock}</td>
                <td style={{ padding: '16px' }}>
                  <span style={{
                    fontSize: 12, fontWeight: 700, padding: '4px 12px', borderRadius: 12,
                    background: p.status === 'Active' ? '#03a68515' : '#ff3f6c15',
                    color: p.status === 'Active' ? '#03a685' : '#ff3f6c',
                  }}>{p.status}</span>
                </td>
                <td style={{ padding: '16px' }}>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#696b79' }}><Eye size={16} /></button>
                    <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#696b79' }}><Edit size={16} /></button>
                    <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#ff3f6c' }}><Trash2 size={16} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
