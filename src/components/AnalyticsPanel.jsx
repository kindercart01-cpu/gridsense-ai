export default function AnalyticsPanel({ analysis }) {
  if (!analysis) return null;

  const rows = [
    { label: 'Market Structure', value: analysis.marketStructure, color: analysis.bos ? 'var(--accent-gold)' : 'var(--text-secondary)' },
    { label: 'Smart Money', value: analysis.smartMoney, color: analysis.orderBlock ? 'var(--accent-purple)' : 'var(--text-muted)' },
    { label: 'BOS Detected', value: analysis.bos ? 'YES' : 'NO', color: analysis.bos ? 'var(--green)' : 'var(--text-muted)' },
    { label: 'CHOCH Detected', value: analysis.choch ? 'YES' : 'NO', color: analysis.choch ? 'var(--accent-gold)' : 'var(--text-muted)' },
    { label: 'Grid Strength', value: `${analysis.gridStrength}%`, color: analysis.gridStrength > 70 ? 'var(--accent-gold)' : 'var(--accent-blue)' },
    { label: 'Breakout Probability', value: `${analysis.breakoutProb}%`, color: analysis.breakoutProb > 60 ? 'var(--green)' : 'var(--text-muted)' },
    { label: 'Trend Strength', value: `${Math.round(analysis.trendStrength)}%`, color: 'var(--accent-cyan)' },
    { label: 'EMA 20', value: analysis.ema20, color: 'var(--accent-blue-light)' },
    { label: 'EMA 50', value: analysis.ema50, color: 'var(--accent-gold)' },
  ];

  return (
    <div className="card">
      <div className="card-header">
        <h2><span className="icon">🤖</span> AI Analytics — {analysis.pair} {analysis.tf}</h2>
      </div>
      <div className="card-body">
        {rows.map((r, i) => (
          <div className="meter-row" key={i}>
            <span className="meter-label">{r.label}</span>
            <span className="meter-value" style={{ color: r.color }}>{r.value}</span>
          </div>
        ))}
        {analysis.orderBlock && (
          <div style={{ marginTop: '10px', padding: '10px', background: 'rgba(139, 92, 246, 0.08)', borderRadius: '8px', border: '1px solid rgba(139, 92, 246, 0.2)' }}>
            <div style={{ fontSize: '11px', fontWeight: 600, color: 'var(--accent-purple)', marginBottom: '4px' }}>🏛️ {analysis.orderBlock.type}</div>
            <div style={{ fontSize: '10px', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>
              Zone: {analysis.orderBlock.zone[0]} — {analysis.orderBlock.zone[1]} | Strength: {analysis.orderBlock.strength}%
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
