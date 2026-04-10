import { Download } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const earningsData = [
  { month: 'Jan', earnings: 12400 }, { month: 'Feb', earnings: 18600 },
  { month: 'Mar', earnings: 24200 }, { month: 'Apr', earnings: 15800 },
  { month: 'May', earnings: 31400 }, { month: 'Jun', earnings: 28900 },
];

const transactions = [
  { id: 'TXN-8901', amount: '₹8,400', type: 'Payout', date: '08 Apr 2026', status: 'Completed' },
  { id: 'TXN-8900', amount: '₹12,400', type: 'Payout', date: '01 Apr 2026', status: 'Pending' },
  { id: 'TXN-8899', amount: '₹6,200', type: 'Payout', date: '25 Mar 2026', status: 'Completed' },
  { id: 'TXN-8898', amount: '-₹1,899', type: 'Refund', date: '20 Mar 2026', status: 'Completed' },
  { id: 'TXN-8897', amount: '₹15,600', type: 'Payout', date: '15 Mar 2026', status: 'Completed' },
];

const card: React.CSSProperties = { background: '#fff', border: '1px solid #eaeaec', borderRadius: 4, padding: 24 };

export default function Earnings() {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 900 }}>Earnings</h1>
          <p style={{ fontSize: 14, color: '#696b79', marginTop: 4 }}>Track your revenue and payouts</p>
        </div>
        <button style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#fff', color: '#282c3f', border: '1px solid #d4d5d9', padding: '10px 24px', borderRadius: 4, fontSize: 14, fontWeight: 700, cursor: 'pointer' }}>
          <Download size={18} /> Download Report
        </button>
      </div>

      {/* Summary */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 32 }}>
        {[
          { label: 'Total Earnings', value: '₹1,31,400' },
          { label: 'Pending Payout', value: '₹12,400' },
          { label: 'This Month', value: '₹15,800' },
        ].map((s, i) => (
          <div key={i} style={card}>
            <p style={{ fontSize: 12, color: '#696b79', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>{s.label}</p>
            <p style={{ fontSize: 28, fontWeight: 900 }}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div style={{ ...card, marginBottom: 24 }}>
        <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 24 }}>Monthly Earnings</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={earningsData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="month" fontSize={12} tick={{ fill: '#696b79' }} />
            <YAxis fontSize={12} tick={{ fill: '#696b79' }} />
            <Tooltip />
            <Bar dataKey="earnings" fill="#ff905a" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Transactions */}
      <div style={card}>
        <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20 }}>Recent Transactions</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #eaeaec' }}>
              {['Transaction ID', 'Amount', 'Type', 'Date', 'Status'].map(h => (
                <th key={h} style={{ textAlign: 'left', padding: '12px 16px', fontSize: 12, color: '#696b79', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {transactions.map(t => (
              <tr key={t.id} style={{ borderBottom: '1px solid #f5f5f6' }}>
                <td style={{ padding: 16, fontSize: 14, fontWeight: 700, fontFamily: 'monospace' }}>{t.id}</td>
                <td style={{ padding: 16, fontSize: 14, fontWeight: 700, color: t.type === 'Refund' ? '#ff3f6c' : '#03a685' }}>{t.amount}</td>
                <td style={{ padding: 16, fontSize: 14 }}>{t.type}</td>
                <td style={{ padding: 16, fontSize: 13, color: '#696b79' }}>{t.date}</td>
                <td style={{ padding: 16 }}>
                  <span style={{
                    fontSize: 12, fontWeight: 700, padding: '4px 12px', borderRadius: 12,
                    background: t.status === 'Completed' ? '#03a68515' : '#ff905a15',
                    color: t.status === 'Completed' ? '#03a685' : '#ff905a',
                  }}>{t.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
