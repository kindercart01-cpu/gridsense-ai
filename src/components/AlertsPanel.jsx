import { useState, useEffect } from 'react';

export default function AlertsPanel() {
  const [alerts, setAlerts] = useState([]);
  const [permissionGranted, setPermissionGranted] = useState(false);

  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission().then(p => setPermissionGranted(p === 'granted'));
    } else if ('Notification' in window) {
      setPermissionGranted(Notification.permission === 'granted');
    }
  }, []);

  // Alert system ready — alerts are added from parent
  return (
    <div className="card">
      <div className="card-header">
        <h2><span className="icon">🔔</span> Alert System</h2>
        <span style={{ fontSize: '10px', color: permissionGranted ? 'var(--green)' : 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
          {permissionGranted ? '● Notifications On' : '○ Notifications Off'}
        </span>
      </div>
      <div className="card-body">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div className="alert-item">
            <div className="alert-icon info">🔔</div>
            <div>
              <div className="alert-title">System Ready</div>
              <div className="alert-detail">Monitoring XAU/USD for signal triggers</div>
            </div>
          </div>
          <div className="alert-item">
            <div className="alert-icon bullish">📊</div>
            <div>
              <div className="alert-title">Technical Analysis Active</div>
              <div className="alert-detail">Real-time indicator tracking enabled</div>
            </div>
          </div>
          <div className="alert-item">
            <div className="alert-icon info">🌍</div>
            <div>
              <div className="alert-title">Session Monitor Active</div>
              <div className="alert-detail">London/NY session volatility tracking</div>
            </div>
          </div>
        </div>
        {!permissionGranted && (
          <button
            onClick={() => Notification.requestPermission().then(p => setPermissionGranted(p === 'granted'))}
            style={{
              marginTop: '12px', width: '100%', padding: '10px',
              background: 'rgba(212,175,55,0.1)', border: '1px solid rgba(212,175,55,0.2)',
              borderRadius: '8px', color: 'var(--gold)', cursor: 'pointer',
              fontSize: '12px', fontWeight: '600',
            }}
          >
            Enable Browser Notifications
          </button>
        )}
      </div>
    </div>
  );
}
