export default function StatsBar({ analysis, session }) {
  if (!analysis) return null;

  const formatPrice = (p) => {
    if (p > 10000) return p.toFixed(2);
    if (p > 100) return p.toFixed(3);
    return p.toFixed(5);
  };

  const stats = [
    { label: 'Price', value: formatPrice(analysis.currentPrice), color: 'var(--text-primary)' },
    { label: 'Spread', value: `${analysis.spread} pts`, color: 'var(--accent-cyan)' },
    { label: 'RSI', value: analysis.rsi, color: analysis.rsi > 70 ? 'var(--red)' : analysis.rsi < 30 ? 'var(--green)' : 'var(--accent-blue-light)' },
    { label: 'Volatility', value: `${analysis.volatility}%`, color: analysis.volatility > 70 ? 'var(--red)' : 'var(--accent-gold)' },
    { label: 'Trend', value: analysis.trend, color: analysis.trend === 'BULLISH' ? 'var(--green)' : analysis.trend === 'BEARISH' ? 'var(--red)' : 'var(--text-muted)' },
    { label: 'ATR', value: analysis.atr, color: 'var(--accent-purple)' },
    { label: 'Session', value: session.name, color: session.color },
    { label: 'Confidence', value: `${analysis.confidence}%`, color: analysis.confidence >= 80 ? 'var(--green)' : analysis.confidence >= 60 ? 'var(--accent-gold)' : 'var(--red)' },
  ];

  return (
    <div className="stats-grid" style={{ gridTemplateColumns: `repeat(${stats.length}, 1fr)` }}>
      {stats.map((s, i) => (
        <div className="stat-card" key={i}>
          <div className="stat-label">{s.label}</div>
          <div className="stat-value" style={{ color: s.color, fontSize: s.value.toString().length > 8 ? '13px' : '16px' }}>{s.value}</div>
        </div>
      ))}
    </div>
  );
}
