export default function MarketHeatmap({ volatility, session }) {
  const buyPressure = session?.name === 'London' || session?.name === 'New York' ? 55 : 45;
  const sellPressure = 100 - buyPressure;

  return (
    <div className="card">
      <div className="card-header">
        <h2><span className="icon">🔥</span> Market Heatmap — XAU/USD</h2>
      </div>
      <div className="card-body">
        {/* Bull vs Bear bar */}
        <div style={{ marginBottom: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', marginBottom: '6px' }}>
            <span style={{ color: 'var(--green)' }}>Buyers {buyPressure}%</span>
            <span style={{ color: 'var(--red)' }}>Sellers {sellPressure}%</span>
          </div>
          <div className="heatmap-bar">
            <div className="segment" style={{ flex: buyPressure, background: 'rgba(16,185,129,0.3)', color: 'var(--green)' }}>
              {buyPressure}%
            </div>
            <div className="segment" style={{ flex: sellPressure, background: 'rgba(239,68,68,0.3)', color: 'var(--red)' }}>
              {sellPressure}%
            </div>
          </div>
        </div>

        <div className="heat-grid">
          <div className="heat-item">
            <div className="heat-item-label">Bullish Pressure</div>
            <div className="heat-item-value" style={{ color: 'var(--green)' }}>{buyPressure}%</div>
            <div className="meter-bar-h" style={{ marginTop: '8px' }}>
              <div className="fill" style={{ width: `${buyPressure}%`, background: 'var(--green)' }} />
            </div>
          </div>
          <div className="heat-item">
            <div className="heat-item-label">Bearish Pressure</div>
            <div className="heat-item-value" style={{ color: 'var(--red)' }}>{sellPressure}%</div>
            <div className="meter-bar-h" style={{ marginTop: '8px' }}>
              <div className="fill" style={{ width: `${sellPressure}%`, background: 'var(--red)' }} />
            </div>
          </div>
          <div className="heat-item">
            <div className="heat-item-label">Session Volatility</div>
            <div className="heat-item-value" style={{ color: 'var(--gold)' }}>{volatility || 0}%</div>
            <div className="meter-bar-h" style={{ marginTop: '8px' }}>
              <div className="fill" style={{ width: `${volatility || 0}%`, background: 'var(--gold)' }} />
            </div>
          </div>
          <div className="heat-item">
            <div className="heat-item-label">Momentum</div>
            <div className="heat-item-value" style={{ color: 'var(--cyan)' }}>
              {session?.volatility === 'Very High' ? 'Strong' : session?.volatility === 'High' ? 'Moderate' : 'Weak'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
