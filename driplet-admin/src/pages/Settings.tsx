import { Save } from 'lucide-react';

const card: React.CSSProperties = { background: '#fff', border: '1px solid #eaeaec', borderRadius: 4, padding: 32 };
const inputStyle: React.CSSProperties = {
  width: '100%', border: '1px solid #d4d5d9', padding: '10px 16px',
  borderRadius: 4, fontSize: 14, color: '#282c3f', outline: 'none',
};
const labelStyle: React.CSSProperties = {
  fontSize: 12, fontWeight: 700, color: '#696b79', textTransform: 'uppercase' as const,
  letterSpacing: 1, marginBottom: 8, display: 'block',
};

export default function Settings() {
  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 24, fontWeight: 900, color: '#282c3f' }}>Settings</h1>
        <p style={{ fontSize: 14, color: '#696b79', marginTop: 4 }}>Manage your store configuration</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 24, maxWidth: 800 }}>
        
        {/* Store Info */}
        <div style={card}>
          <h3 style={{ fontSize: 16, fontWeight: 700, color: '#282c3f', marginBottom: 24 }}>Store Information</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
            <div>
              <label style={labelStyle}>Store Name</label>
              <input defaultValue="Driplet" style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Store URL</label>
              <input defaultValue="https://driplet.in" style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Support Email</label>
              <input defaultValue="support@driplet.in" style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Phone</label>
              <input defaultValue="+91 80-46112345" style={inputStyle} />
            </div>
          </div>
        </div>

        {/* Payment */}
        <div style={card}>
          <h3 style={{ fontSize: 16, fontWeight: 700, color: '#282c3f', marginBottom: 24 }}>Payment Settings</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {['UPI Payments', 'Credit/Debit Cards', 'Net Banking', 'Cash on Delivery', 'Wallet Payments'].map((method, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid #f5f5f6' }}>
                <span style={{ fontSize: 14, color: '#282c3f', fontWeight: 600 }}>{method}</span>
                <label style={{ position: 'relative', display: 'inline-block', width: 44, height: 24 }}>
                  <input type="checkbox" defaultChecked={i < 4} style={{ opacity: 0, width: 0, height: 0 }} />
                  <span style={{
                    position: 'absolute', cursor: 'pointer', top: 0, left: 0, right: 0, bottom: 0,
                    background: i < 4 ? '#03a685' : '#d4d5d9', borderRadius: 24, transition: '0.3s',
                  }}>
                    <span style={{
                      position: 'absolute', height: 18, width: 18, left: i < 4 ? 22 : 3, bottom: 3,
                      background: '#fff', borderRadius: '50%', transition: '0.3s',
                    }}></span>
                  </span>
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Shipping */}
        <div style={card}>
          <h3 style={{ fontSize: 16, fontWeight: 700, color: '#282c3f', marginBottom: 24 }}>Shipping Configuration</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
            <div>
              <label style={labelStyle}>Free Shipping Above</label>
              <input defaultValue="499" style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Standard Delivery (days)</label>
              <input defaultValue="4-6" style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Express Delivery (days)</label>
              <input defaultValue="1-2" style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>COD Charge</label>
              <input defaultValue="49" style={inputStyle} />
            </div>
          </div>
        </div>

        <button style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          background: '#ff3f6c', color: '#fff', border: 'none',
          padding: '14px 32px', borderRadius: 4, fontSize: 14, fontWeight: 700,
          cursor: 'pointer', textTransform: 'uppercase', letterSpacing: 1,
          width: 'fit-content',
        }}>
          <Save size={18} /> Save Changes
        </button>
      </div>
    </div>
  );
}
