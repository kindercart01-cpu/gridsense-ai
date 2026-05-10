export default function SignalTable({ signals }) {
  if (!signals || signals.length === 0) {
    return <div style={{ padding: '16px', color: 'var(--text-muted)', textAlign: 'center', fontSize: '12px' }}>No signals for selected timeframe</div>;
  }

  const getConfColor = (c) => {
    if (c >= 80) return 'var(--green)';
    if (c >= 60) return 'var(--accent-gold)';
    return 'var(--red)';
  };

  const formatPrice = (p) => {
    if (p > 10000) return p.toFixed(2);
    if (p > 100) return p.toFixed(3);
    return p.toFixed(5);
  };

  return (
    <div style={{ overflowX: 'auto' }}>
      <table className="signal-table">
        <thead>
          <tr>
            <th>Pair</th>
            <th>TF</th>
            <th>Trend</th>
            <th>Signal</th>
            <th>Confidence</th>
            <th>Entry</th>
            <th>SL</th>
            <th>TP1</th>
            <th>TP2</th>
            <th>Structure</th>
            <th>Grid</th>
          </tr>
        </thead>
        <tbody>
          {signals.map((s, i) => (
            <tr key={`${s.pair}-${s.tf}-${i}`}>
              <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{s.pair}</td>
              <td>{s.tf}</td>
              <td>
                <span style={{ color: s.trend === 'BULLISH' ? 'var(--green)' : s.trend === 'BEARISH' ? 'var(--red)' : 'var(--text-muted)' }}>
                  {s.trend === 'BULLISH' ? '▲' : s.trend === 'BEARISH' ? '▼' : '◆'} {s.trend}
                </span>
              </td>
              <td>
                <span className={s.signal === 'BUY' ? 'badge-buy' : s.signal === 'SELL' ? 'badge-sell' : 'badge-neutral'}>
                  {s.signal}
                </span>
              </td>
              <td>
                <div className="confidence-bar-wrapper">
                  <div className="confidence-bar">
                    <div className="confidence-fill" style={{ width: `${s.confidence}%`, background: getConfColor(s.confidence) }} />
                  </div>
                  <span className="confidence-val" style={{ color: getConfColor(s.confidence) }}>{s.confidence}%</span>
                </div>
              </td>
              <td>{formatPrice(s.entry)}</td>
              <td style={{ color: 'var(--red-light)' }}>{formatPrice(s.sl)}</td>
              <td style={{ color: 'var(--green-light)' }}>{formatPrice(s.tp1)}</td>
              <td style={{ color: 'var(--green-light)' }}>{formatPrice(s.tp2)}</td>
              <td style={{ fontSize: '10px', color: s.bos ? 'var(--accent-gold)' : 'var(--text-muted)' }}>
                {s.marketStructure}
              </td>
              <td>
                <div className="confidence-bar-wrapper">
                  <div className="confidence-bar" style={{ width: '50px' }}>
                    <div className="confidence-fill" style={{ width: `${s.gridStrength}%`, background: s.gridStrength > 70 ? 'var(--accent-gold)' : 'var(--accent-blue)' }} />
                  </div>
                  <span className="confidence-val" style={{ fontSize: '10px' }}>{s.gridStrength}%</span>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
