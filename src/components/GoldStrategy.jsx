export default function GoldStrategy({ analysis, session }) {
  if (!analysis) return null;

  const strategies = [
    {
      name: 'Scalp Opportunity',
      active: analysis.volatility > 50 && analysis.confidence > 60,
      description: analysis.signal === 'BUY' ? 'Long scalp on pullback to EMA20' : 'Short scalp on rejection from resistance',
      icon: '⚡',
    },
    {
      name: 'Momentum Breakout',
      active: analysis.breakoutProb > 65 && analysis.bos,
      description: `${analysis.trend} breakout with ${analysis.breakoutProb}% probability`,
      icon: '🚀',
    },
    {
      name: 'Reversal Zone',
      active: analysis.rsi > 75 || analysis.rsi < 25,
      description: analysis.rsi > 75 ? 'Overbought — potential reversal short' : analysis.rsi < 25 ? 'Oversold — potential reversal long' : 'No reversal zone',
      icon: '🔄',
    },
    {
      name: 'Session Volatility',
      active: session.name === 'London' || session.name === 'New York',
      description: `${session.name} session — ${session.volatility} volatility expected`,
      icon: '🌍',
    },
  ];

  return (
    <div className="card glow-border" style={{ borderColor: 'rgba(245, 158, 11, 0.2)' }}>
      <div className="card-header" style={{ borderBottomColor: 'rgba(245, 158, 11, 0.15)' }}>
        <h2><span className="icon" style={{ color: 'var(--accent-gold)' }}>🥇</span> Gold Strategy Intelligence</h2>
        <span style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', color: 'var(--accent-gold)', background: 'rgba(245, 158, 11, 0.1)', padding: '3px 8px', borderRadius: '4px' }}>
          {session.name} • {session.volatility}
        </span>
      </div>
      <div className="card-body">
        {strategies.map((s, i) => (
          <div key={i} style={{
            display: 'flex', alignItems: 'center', gap: '10px', padding: '10px',
            marginBottom: '6px', borderRadius: '8px',
            background: s.active ? 'rgba(245, 158, 11, 0.06)' : 'rgba(255,255,255,0.02)',
            border: `1px solid ${s.active ? 'rgba(245, 158, 11, 0.15)' : 'transparent'}`,
            transition: 'all 0.3s',
          }}>
            <span style={{ fontSize: '18px' }}>{s.icon}</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '12px', fontWeight: 600, color: s.active ? 'var(--accent-gold-light)' : 'var(--text-muted)' }}>{s.name}</div>
              <div style={{ fontSize: '10px', color: 'var(--text-secondary)', marginTop: '2px' }}>{s.description}</div>
            </div>
            <div style={{
              width: '8px', height: '8px', borderRadius: '50%',
              background: s.active ? 'var(--green)' : 'var(--text-muted)',
              boxShadow: s.active ? '0 0 8px var(--green)' : 'none',
            }} />
          </div>
        ))}

        {/* Supply/Demand zones */}
        {analysis.supplyDemand.length > 0 && (
          <div style={{ marginTop: '10px' }}>
            <div style={{ fontSize: '10px', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '6px', letterSpacing: '0.5px' }}>
              Key Levels
            </div>
            {analysis.supplyDemand.map((z, i) => (
              <div key={i} style={{
                display: 'flex', justifyContent: 'space-between', padding: '6px 8px',
                background: z.type === 'resistance' ? 'rgba(239, 68, 68, 0.06)' : 'rgba(16, 185, 129, 0.06)',
                borderRadius: '4px', marginBottom: '4px',
                borderLeft: `2px solid ${z.type === 'resistance' ? 'var(--red)' : 'var(--green)'}`,
              }}>
                <span style={{ fontSize: '10px', color: 'var(--text-secondary)', textTransform: 'capitalize' }}>{z.type}</span>
                <span style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', fontWeight: 600, color: z.type === 'resistance' ? 'var(--red-light)' : 'var(--green-light)' }}>
                  {z.price}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
