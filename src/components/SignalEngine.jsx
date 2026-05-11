export default function SignalEngine({ price, session }) {
  if (!price || !session?.active) {
    return (
      <div className="card">
        <div className="card-header">
          <h2><span className="icon">🤖</span> AI Signal Engine</h2>
        </div>
        <div className="card-body" style={{ textAlign: 'center', padding: '32px', color: 'var(--text-muted)' }}>
          {!price ? 'Waiting for price data...' : 'Market is currently closed'}
        </div>
      </div>
    );
  }

  // Signals derived from TradingView Technical Analysis widget
  // This component shows the signal interpretation panel
  const atrMap = { 'Asian': 3.5, 'London': 8.5, 'New York': 12, 'NY Close': 5, 'Off-Hours': 2.5 };
  const atr = atrMap[session.name] || 5;

  // The actual signal direction comes from TradingView's technical analysis widget
  // We display the trade setup framework here
  const entry = price;
  const slLong = +(price - atr * 1.5).toFixed(2);
  const tp1Long = +(price + atr * 1.2).toFixed(2);
  const tp2Long = +(price + atr * 2.4).toFixed(2);
  const slShort = +(price + atr * 1.5).toFixed(2);
  const tp1Short = +(price - atr * 1.2).toFixed(2);
  const tp2Short = +(price - atr * 2.4).toFixed(2);
  const rrLong = ((tp1Long - entry) / (entry - slLong)).toFixed(2);
  const rrShort = ((entry - tp1Short) / (slShort - entry)).toFixed(2);

  return (
    <div className="card">
      <div className="card-header">
        <h2><span className="icon">🤖</span> AI Signal Engine</h2>
        <span style={{ fontSize: '10px', color: 'var(--gold)', fontFamily: 'var(--font-mono)', background: 'rgba(212,175,55,0.08)', padding: '3px 8px', borderRadius: '4px' }}>
          Live • {session.name}
        </span>
      </div>
      <div className="card-body">
        <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '16px' }}>
          Signal direction is determined by the Technical Analysis widget above. Below are pre-calculated trade setups for both directions.
        </p>
        <div className="two-col">
          {/* Long Setup */}
          <div className="signal-card buy">
            <div className="signal-type buy">▲ BUY Setup</div>
            <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '8px' }}>If TA shows Strong Buy / Buy</div>
            <div className="signal-detail-grid">
              <div className="signal-detail-item">
                <div className="signal-detail-label">Entry</div>
                <div className="signal-detail-value">${entry.toFixed(2)}</div>
              </div>
              <div className="signal-detail-item">
                <div className="signal-detail-label">Stop Loss</div>
                <div className="signal-detail-value" style={{ color: 'var(--red)' }}>${slLong}</div>
              </div>
              <div className="signal-detail-item">
                <div className="signal-detail-label">TP 1</div>
                <div className="signal-detail-value" style={{ color: 'var(--green)' }}>${tp1Long}</div>
              </div>
              <div className="signal-detail-item">
                <div className="signal-detail-label">TP 2</div>
                <div className="signal-detail-value" style={{ color: 'var(--green)' }}>${tp2Long}</div>
              </div>
              <div className="signal-detail-item">
                <div className="signal-detail-label">Risk:Reward</div>
                <div className="signal-detail-value" style={{ color: parseFloat(rrLong) >= 1 ? 'var(--green)' : 'var(--red)' }}>1:{rrLong}</div>
              </div>
              <div className="signal-detail-item">
                <div className="signal-detail-label">ATR</div>
                <div className="signal-detail-value">${atr.toFixed(1)}</div>
              </div>
            </div>
          </div>

          {/* Short Setup */}
          <div className="signal-card sell">
            <div className="signal-type sell">▼ SELL Setup</div>
            <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '8px' }}>If TA shows Strong Sell / Sell</div>
            <div className="signal-detail-grid">
              <div className="signal-detail-item">
                <div className="signal-detail-label">Entry</div>
                <div className="signal-detail-value">${entry.toFixed(2)}</div>
              </div>
              <div className="signal-detail-item">
                <div className="signal-detail-label">Stop Loss</div>
                <div className="signal-detail-value" style={{ color: 'var(--red)' }}>${slShort}</div>
              </div>
              <div className="signal-detail-item">
                <div className="signal-detail-label">TP 1</div>
                <div className="signal-detail-value" style={{ color: 'var(--green)' }}>${tp1Short}</div>
              </div>
              <div className="signal-detail-item">
                <div className="signal-detail-label">TP 2</div>
                <div className="signal-detail-value" style={{ color: 'var(--green)' }}>${tp2Short}</div>
              </div>
              <div className="signal-detail-item">
                <div className="signal-detail-label">Risk:Reward</div>
                <div className="signal-detail-value" style={{ color: parseFloat(rrShort) >= 1 ? 'var(--green)' : 'var(--red)' }}>1:{rrShort}</div>
              </div>
              <div className="signal-detail-item">
                <div className="signal-detail-label">ATR</div>
                <div className="signal-detail-value">${atr.toFixed(1)}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
