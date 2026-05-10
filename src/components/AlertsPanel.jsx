export default function AlertsPanel({ alerts }) {
  const iconMap = {
    bullish: { emoji: '🟢', cls: 'bullish' },
    bearish: { emoji: '🔴', cls: 'bearish' },
    info: { emoji: '🔵', cls: 'info' },
    warning: { emoji: '🟡', cls: 'warning' },
  };

  return (
    <div className="card" style={{ maxHeight: '320px' }}>
      <div className="card-header">
        <h2><span className="icon">🔔</span> Smart Alerts</h2>
        <span style={{ fontSize: '10px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>{alerts.length} active</span>
      </div>
      <div className="card-body" style={{ overflowY: 'auto', maxHeight: '260px' }}>
        {alerts.length === 0 ? (
          <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '20px', fontSize: '12px' }}>Monitoring markets...</div>
        ) : (
          alerts.map(a => {
            const ic = iconMap[a.type] || iconMap.info;
            return (
              <div className="alert-item" key={a.id}>
                <div className={`alert-icon ${ic.cls}`}>{ic.emoji}</div>
                <div className="alert-content">
                  <div className="alert-title">{a.title}</div>
                  <div className="alert-time">{a.detail} • {a.time}</div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
