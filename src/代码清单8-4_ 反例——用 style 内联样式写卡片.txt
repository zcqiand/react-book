// 反例：不要这样做
function BadCard() {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
      padding: '24px',
      borderRadius: '12px',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
      backgroundColor: '#ffffff'
    }}>
      <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#3b82f6' }} />
      <div>
        <h3 style={{ fontSize: '18px', fontWeight: '600', margin: '0 0 4px 0' }}>标题</h3>
        <p style={{ fontSize: '14px', color: '#6b7280', margin: '0' }}>描述文字</p>
      </div>
    </div>
  );
}