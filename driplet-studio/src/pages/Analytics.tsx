import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const demoData = [
  { age: '13-17', male: 15, female: 20 },
  { age: '18-24', male: 45, female: 35 },
  { age: '25-34', male: 25, female: 30 },
  { age: '35-44', male: 10, female: 12 },
  { age: '45+', male: 5, female: 3 },
];

const card = { background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 12, padding: 32, backdropFilter: 'blur(10px)' };

export default function Analytics() {
  return (
    <div>
      <div style={{ marginBottom: 40 }}>
        <h1 style={{ fontSize: 32, fontWeight: 900, color: '#fff' }}>Analytics deeply</h1>
        <p style={{ fontSize: 16, color: '#a0a0a0', marginTop: 4 }}>Understand your audience and reach</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 24 }}>
        <div style={card}>
          <h3 style={{ fontSize: 20, fontWeight: 800, color: '#fff', marginBottom: 32 }}>Audience Demographics</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={demoData} layout="vertical" margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={true} vertical={false} />
              <XAxis type="number" fontSize={14} tick={{ fill: '#a0a0a0' }} axisLine={false} tickLine={false} />
              <YAxis dataKey="age" type="category" fontSize={14} tick={{ fill: '#a0a0a0' }} axisLine={false} tickLine={false} width={60} />
              <Tooltip cursor={{ fill: 'rgba(255,255,255,0.05)' }} contentStyle={{ background: '#1e1e1e', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, color: '#fff' }} />
              <Bar dataKey="female" stackId="a" fill="#ff3f6c" radius={[0, 0, 0, 0]} name="Female %" />
              <Bar dataKey="male" stackId="a" fill="#8b5cf6" radius={[0, 4, 4, 0]} name="Male %" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div style={card}>
          <h3 style={{ fontSize: 20, fontWeight: 800, color: '#fff', marginBottom: 32 }}>Traffic Sources</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {[
              { source: 'Instagram Reels', percent: 45, color: '#E1306C' },
              { source: 'YouTube Shorts', percent: 30, color: '#FF0000' },
              { source: 'Driplet Discover', percent: 15, color: '#8b5cf6' },
              { source: 'Direct / Share', percent: 10, color: '#10b981' },
            ].map((s, i) => (
              <div key={i}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <span style={{ fontSize: 15, fontWeight: 700, color: '#fff' }}>{s.source}</span>
                  <span style={{ fontSize: 15, color: '#a0a0a0', fontWeight: 600 }}>{s.percent}%</span>
                </div>
                <div style={{ height: 8, background: 'rgba(255,255,255,0.1)', borderRadius: 4, overflow: 'hidden' }}>
                  <div style={{ width: `${s.percent}%`, height: '100%', background: s.color, borderRadius: 4 }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
{/* 
      <div style={card}>
        <h3 style={{ fontSize: 20, fontWeight: 800, color: '#fff', marginBottom: 24 }}>Conversion Metrics</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
          <div style={{ padding: 24, background: 'rgba(255,255,255,0.03)', borderRadius: 8, border: '1px solid rgba(255,255,255,0.05)' }}>
            <p style={{ fontSize: 14, color: '#a0a0a0', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1 }}>Products Sold via Content</p>
            <p style={{ fontSize: 32, fontWeight: 900, color: '#fff', marginTop: 12 }}>1,452</p>
          </div>
          <div style={{ padding: 24, background: 'rgba(255,255,255,0.03)', borderRadius: 8, border: '1px solid rgba(255,255,255,0.05)' }}>
            <p style={{ fontSize: 14, color: '#a0a0a0', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1 }}>Est. Commission Earned</p>
            <p style={{ fontSize: 32, fontWeight: 900, color: '#03a685', marginTop: 12 }}>₹1,84,200</p>
          </div>
          <div style={{ padding: 24, background: 'rgba(255,255,255,0.03)', borderRadius: 8, border: '1px solid rgba(255,255,255,0.05)' }}>
            <p style={{ fontSize: 14, color: '#a0a0a0', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1 }}>Avg. Conversion Rate</p>
            <p style={{ fontSize: 32, fontWeight: 900, color: '#fff', marginTop: 12 }}>4.2%</p>
          </div>
        </div>
      </div> */}
    </div>
  );
}
