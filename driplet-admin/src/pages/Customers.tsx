import { Search, Mail } from 'lucide-react';

const customers = [
  { id: 1, name: 'Rahul Sharma', email: 'rahul@gmail.com', phone: '+91 98765 43210', orders: 12, spent: '₹24,500', joined: 'Jan 2026', city: 'Mumbai' },
  { id: 2, name: 'Priya Patel', email: 'priya@gmail.com', phone: '+91 87654 32109', orders: 8, spent: '₹18,200', joined: 'Feb 2026', city: 'Delhi' },
  { id: 3, name: 'Amit Kumar', email: 'amit@yahoo.com', phone: '+91 76543 21098', orders: 5, spent: '₹9,800', joined: 'Feb 2026', city: 'Bangalore' },
  { id: 4, name: 'Sneha Gupta', email: 'sneha@gmail.com', phone: '+91 65432 10987', orders: 15, spent: '₹31,400', joined: 'Dec 2025', city: 'Pune' },
  { id: 5, name: 'Vikram Singh', email: 'vikram@outlook.com', phone: '+91 54321 09876', orders: 3, spent: '₹4,500', joined: 'Mar 2026', city: 'Chennai' },
  { id: 6, name: 'Anjali Reddy', email: 'anjali@gmail.com', phone: '+91 43210 98765', orders: 7, spent: '₹14,300', joined: 'Jan 2026', city: 'Hyderabad' },
];

const card: React.CSSProperties = { background: '#fff', border: '1px solid #eaeaec', borderRadius: 4, padding: 24 };

export default function Customers() {
  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 24, fontWeight: 900, color: '#282c3f' }}>Customers</h1>
        <p style={{ fontSize: 14, color: '#696b79', marginTop: 4 }}>{customers.length} registered customers</p>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 24 }}>
        {[
          { label: 'Total Customers', value: '892' },
          { label: 'New This Month', value: '47' },
          { label: 'Avg. Order Value', value: '₹1,850' },
        ].map((s, i) => (
          <div key={i} style={card}>
            <p style={{ fontSize: 12, color: '#696b79', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>{s.label}</p>
            <p style={{ fontSize: 28, fontWeight: 900, color: '#282c3f' }}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Search */}
      <div style={{ ...card, marginBottom: 16, padding: 16, display: 'flex', gap: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#f5f5f6', padding: '8px 16px', borderRadius: 4, flex: 1 }}>
          <Search size={16} color="#696b79" />
          <input placeholder="Search by name, email or phone..." style={{ border: 'none', background: 'transparent', outline: 'none', fontSize: 14, width: '100%' }} />
        </div>
      </div>

      {/* Table */}
      <div style={card}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #eaeaec' }}>
              {['Customer', 'Phone', 'City', 'Orders', 'Total Spent', 'Joined', ''].map(h => (
                <th key={h} style={{ textAlign: 'left', padding: '12px 16px', fontSize: 12, color: '#696b79', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {customers.map(c => (
              <tr key={c.id} style={{ borderBottom: '1px solid #f5f5f6' }}>
                <td style={{ padding: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{
                      width: 36, height: 36, borderRadius: '50%', background: '#feeef2',
                      color: '#ff3f6c', display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 14, fontWeight: 700,
                    }}>{c.name[0]}</div>
                    <div>
                      <p style={{ fontSize: 14, fontWeight: 700, color: '#282c3f' }}>{c.name}</p>
                      <p style={{ fontSize: 12, color: '#696b79' }}>{c.email}</p>
                    </div>
                  </div>
                </td>
                <td style={{ padding: '16px', fontSize: 13, color: '#282c3f' }}>{c.phone}</td>
                <td style={{ padding: '16px', fontSize: 14, color: '#282c3f' }}>{c.city}</td>
                <td style={{ padding: '16px', fontSize: 14, fontWeight: 700, color: '#282c3f' }}>{c.orders}</td>
                <td style={{ padding: '16px', fontSize: 14, fontWeight: 700, color: '#03a685' }}>{c.spent}</td>
                <td style={{ padding: '16px', fontSize: 13, color: '#696b79' }}>{c.joined}</td>
                <td style={{ padding: '16px' }}>
                  <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#696b79' }}><Mail size={16} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
