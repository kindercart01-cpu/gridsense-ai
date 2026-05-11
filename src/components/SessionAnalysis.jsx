import { getActiveSession } from '../services/goldDataService';

export default function SessionAnalysis() {
  const current = getActiveSession();
  
  const sessions = [
    { name: 'Asian', hours: '00:00 - 07:00 UTC', color: '#8b5cf6', volatility: 'Low', character: 'Range-bound, consolidation' },
    { name: 'London', hours: '07:00 - 12:00 UTC', color: '#3b82f6', volatility: 'High', character: 'Trend initiation, breakouts' },
    { name: 'New York', hours: '12:00 - 17:00 UTC', color: '#f59e0b', volatility: 'Very High', character: 'Continuation, reversals' },
  ];

  return (
    <div className="card">
      <div className="card-header">
        <h2><span className="icon">🌍</span> Session Analysis</h2>
      </div>
      <div className="card-body">
        <div className="session-grid">
          {sessions.map((s) => (
            <div key={s.name} className={`session-card ${current.name === s.name ? 'active-session' : ''}`}>
              <div className="session-name" style={{ color: s.color }}>{s.name}</div>
              <div className="session-time">{s.hours}</div>
              <div className="session-stat">Volatility: <strong>{s.volatility}</strong></div>
              <div className="session-stat" style={{ fontSize: '10px', marginTop: '4px', color: 'var(--text-muted)' }}>
                {s.character}
              </div>
              {current.name === s.name && (
                <div style={{
                  marginTop: '10px', fontSize: '10px', color: 'var(--green)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px'
                }}>
                  <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: 'var(--green)', boxShadow: '0 0 6px var(--green)' }} />
                  Active Now
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
