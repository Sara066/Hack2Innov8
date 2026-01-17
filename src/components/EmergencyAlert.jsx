export const EmergencyAlert = ({ onCancel }) => (
  <div style={{ backgroundColor: '#dc2626', color: 'white', padding: '40px', borderRadius: '12px', textAlign: 'center' }}>
    <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>🚨 EMERGENCY DETECTED</h1>
    <p style={{ fontSize: '1.2rem', margin: '20px 0' }}>
      Based on your symptoms, you need immediate medical attention.
    </p>
    
    {/* The 'tel:' link triggers the native dialer */}
    <a href="tel:108" style={{ 
      display: 'inline-block', backgroundColor: 'white', color: '#dc2626', 
      padding: '15px 30px', borderRadius: '50px', fontSize: '1.5rem', 
      fontWeight: 'bold', textDecoration: 'none' 
    }}>
      📞 CALL AMBULANCE (108)
    </a>
    
    <button onClick={onCancel} style={{ display: 'block', margin: '20px auto', background: 'none', border: 'none', color: 'white', textDecoration: 'underline', cursor: 'pointer' }}>
      This is not an emergency, go back
    </button>
  </div>
);