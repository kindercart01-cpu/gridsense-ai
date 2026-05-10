import { useEffect, useState } from 'react';

export default function PopupNotification({ alert, onClose }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(onClose, 400);
    }, 6000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const borderColor = alert.type === 'bullish' ? 'var(--green)' : alert.type === 'bearish' ? 'var(--red)' : 'var(--accent-blue)';

  return (
    <div
      className="popup-notification"
      style={{
        borderLeftWidth: '3px',
        borderLeftColor: borderColor,
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateX(0)' : 'translateX(60px)',
        transition: 'all 0.4s ease',
      }}
    >
      <button className="popup-close" onClick={onClose}>✕</button>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
        <span style={{ fontSize: '18px' }}>
          {alert.type === 'bullish' ? '🟢' : alert.type === 'bearish' ? '🔴' : alert.type === 'warning' ? '⚡' : '🔔'}
        </span>
        <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-primary)' }}>GridSense AI Alert</span>
      </div>
      <div style={{ fontSize: '13px', fontWeight: 500, marginBottom: '4px', color: borderColor }}>{alert.title}</div>
      <div style={{ fontSize: '11px', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>{alert.detail}</div>
      <div style={{ fontSize: '10px', color: 'var(--text-muted)', marginTop: '6px' }}>{alert.time}</div>
    </div>
  );
}
