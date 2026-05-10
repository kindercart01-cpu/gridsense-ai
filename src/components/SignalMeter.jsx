export default function SignalMeter({ analysis }) {
  if (!analysis) return null;

  const signal = analysis.signal;
  const confidence = analysis.confidence;

  // Build meter segments
  const segments = 20;
  const filled = Math.round((confidence / 100) * segments);
  const isBuy = signal === 'BUY';
  const isSell = signal === 'SELL';

  const meterColor = isBuy ? 'var(--green)' : isSell ? 'var(--red)' : 'var(--text-muted)';
  const glowColor = isBuy ? 'rgba(16, 185, 129, 0.4)' : isSell ? 'rgba(239, 68, 68, 0.4)' : 'rgba(100, 116, 139, 0.2)';

  return (
    <div className="card">
      <div className="card-header">
        <h2><span className="icon">📡</span> Signal Strength</h2>
        <span className={signal === 'BUY' ? 'badge-buy' : signal === 'SELL' ? 'badge-sell' : 'badge-neutral'} style={{ fontSize: '11px', padding: '4px 10px' }}>
          {signal === 'BUY' ? '▲ ' : signal === 'SELL' ? '▼ ' : ''}{signal}
        </span>
      </div>
      <div className="card-body">
        {/* Visual meter */}
        <div style={{ display: 'flex', gap: '3px', marginBottom: '12px', justifyContent: 'center' }}>
          {Array.from({ length: segments }).map((_, i) => (
            <div
              key={i}
              style={{
                width: '12px',
                height: '28px',
                borderRadius: '3px',
                background: i < filled ? meterColor : 'rgba(255,255,255,0.04)',
                boxShadow: i < filled ? `0 0 6px ${glowColor}` : 'none',
                transition: 'all 0.3s ease',
              }}
            />
          ))}
        </div>
        <div style={{ textAlign: 'center', marginBottom: '12px' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '28px', fontWeight: 800, color: meterColor, textShadow: `0 0 20px ${glowColor}` }}>
            {confidence}%
          </span>
          <div style={{ fontSize: '10px', color: 'var(--text-muted)', marginTop: '2px' }}>
            AI Confidence Level
          </div>
        </div>
        {/* Trade probability sub-meter */}
        <div style={{ display: 'flex', gap: '8px' }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '9px', color: 'var(--text-muted)', marginBottom: '4px', textTransform: 'uppercase' }}>Breakout Prob.</div>
            <div style={{ height: '6px', background: 'rgba(255,255,255,0.04)', borderRadius: '3px', overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${analysis.breakoutProb}%`, background: 'var(--accent-cyan)', borderRadius: '3px', transition: 'width 0.5s' }} />
            </div>
            <div style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', color: 'var(--accent-cyan)', marginTop: '2px' }}>{analysis.breakoutProb}%</div>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '9px', color: 'var(--text-muted)', marginBottom: '4px', textTransform: 'uppercase' }}>Grid Strength</div>
            <div style={{ height: '6px', background: 'rgba(255,255,255,0.04)', borderRadius: '3px', overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${analysis.gridStrength}%`, background: 'var(--accent-gold)', borderRadius: '3px', transition: 'width 0.5s' }} />
            </div>
            <div style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', color: 'var(--accent-gold)', marginTop: '2px' }}>{analysis.gridStrength}%</div>
          </div>
        </div>
      </div>
    </div>
  );
}
