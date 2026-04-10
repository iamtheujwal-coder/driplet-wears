import { Save } from 'lucide-react';

const card: React.CSSProperties = { background: '#fff', border: '1px solid #eaeaec', borderRadius: 4, padding: 32 };
const inputStyle: React.CSSProperties = { width: '100%', border: '1px solid #d4d5d9', padding: '10px 16px', borderRadius: 4, fontSize: 14, outline: 'none' };
const labelStyle: React.CSSProperties = { fontSize: 12, fontWeight: 700, color: '#696b79', textTransform: 'uppercase' as const, letterSpacing: 1, marginBottom: 8, display: 'block' };

export default function Profile() {
  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 24, fontWeight: 900 }}>Seller Profile</h1>
        <p style={{ fontSize: 14, color: '#696b79', marginTop: 4 }}>Manage your store information</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 24, maxWidth: 800 }}>
        <div style={card}>
          <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 24 }}>Business Information</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
            <div><label style={labelStyle}>Business Name</label><input defaultValue="Driplet Seller Hub" style={inputStyle} /></div>
            <div><label style={labelStyle}>GSTIN</label><input defaultValue="29ABCDE1234F1ZK" style={inputStyle} /></div>
            <div><label style={labelStyle}>Contact Email</label><input defaultValue="seller@driplet.in" style={inputStyle} /></div>
            <div><label style={labelStyle}>Contact Phone</label><input defaultValue="+91 98765 43210" style={inputStyle} /></div>
          </div>
        </div>

        <div style={card}>
          <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 24 }}>Bank Details</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
            <div><label style={labelStyle}>Account Holder</label><input defaultValue="Driplet Fashion Pvt. Ltd." style={inputStyle} /></div>
            <div><label style={labelStyle}>Account Number</label><input defaultValue="••••••••4567" style={inputStyle} /></div>
            <div><label style={labelStyle}>IFSC Code</label><input defaultValue="SBIN0001234" style={inputStyle} /></div>
            <div><label style={labelStyle}>Bank Name</label><input defaultValue="State Bank of India" style={inputStyle} /></div>
          </div>
        </div>

        <div style={card}>
          <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 24 }}>Warehouse Address</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
            <div style={{ gridColumn: '1 / -1' }}><label style={labelStyle}>Address Line 1</label><input defaultValue="No. 42, Industrial Layout" style={inputStyle} /></div>
            <div><label style={labelStyle}>City</label><input defaultValue="Bangalore" style={inputStyle} /></div>
            <div><label style={labelStyle}>Pincode</label><input defaultValue="560076" style={inputStyle} /></div>
          </div>
        </div>

        <button style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          background: '#ff905a', color: '#fff', border: 'none', padding: '14px 32px',
          borderRadius: 4, fontSize: 14, fontWeight: 700, cursor: 'pointer',
          textTransform: 'uppercase', letterSpacing: 1, width: 'fit-content',
        }}><Save size={18} /> Save Changes</button>
      </div>
    </div>
  );
}
