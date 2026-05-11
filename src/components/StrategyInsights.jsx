export default function StrategyInsights({ price, session }) {
  if (!price) return null;

  const atrMap = { 'Asian': 3.5, 'London': 8.5, 'New York': 12, 'NY Close': 5, 'Off-Hours': 2.5, 'Closed': 0 };
  const atr = atrMap[session?.name] || 5;

  const strategies = [
    {
      name: 'London Open Breakout',
      icon: '🇬🇧',
      active: session?.name === 'London',
      confidence: session?.name === 'London' ? 78 : 30,
      desc: 'Trade the breakout of Asian session range during London open. Gold typically makes its biggest move at London open.',
      setup: `Entry: Break of Asian H/L ± $${(atr * 0.3).toFixed(1)} | SL: ${(atr * 1.2).toFixed(1)} pts | TP: ${(atr * 2.0).toFixed(1)} pts`,
      condition: 'Requires clear Asian range formation',
    },
    {
      name: 'NY Session Continuation',
      icon: '🇺🇸',
      active: session?.name === 'New York',
      confidence: session?.name === 'New York' ? 72 : 25,
      desc: 'Follow the established London trend during NY overlap. Highest volume period for gold.',
      setup: `Entry: Pullback to EMA20 | SL: ${(atr * 1.5).toFixed(1)} pts | TP: ${(atr * 2.4).toFixed(1)} pts`,
      condition: 'Requires London session to have established clear direction',
    },
    {
      name: 'Liquidity Sweep Reversal',
      icon: '💧',
      active: true,
      confidence: 65,
      desc: 'Wait for price to sweep key liquidity levels (prev day H/L) then reverse. Smart money frequently traps retail at these levels.',
      setup: `Entry: After sweep + confirmation candle | SL: Beyond swept level | TP: Mid-range`,
      condition: 'Requires clear liquidity pool (equal highs/lows)',
    },
    {
      name: 'Order Block Re-entry',
      icon: '🏛️',
      active: true,
      confidence: 70,
      desc: 'Enter on pullback to identified order blocks (last bullish/bearish candle before strong move).',
      setup: `Entry: OB zone touch | SL: Below/above OB | TP: Previous swing H/L`,
      condition: 'Requires fresh unmitigated order block',
    },
    {
      name: 'EMA Ribbon Scalp',
      icon: '📊',
      active: session?.name !== 'Closed' && session?.name !== 'Off-Hours',
      confidence: session?.volatility === 'Very High' ? 75 : session?.volatility === 'High' ? 68 : 45,
      desc: 'Scalp trades using EMA 9/21 crossovers on 1-5 minute timeframes during high volatility sessions.',
      setup: `Entry: EMA9 cross EMA21 | SL: ${(atr * 0.5).toFixed(1)} pts | TP: ${(atr * 0.8).toFixed(1)} pts`,
      condition: `Best during ${session?.volatility === 'Very High' ? 'NY session ✓' : 'high volatility sessions'}`,
    },
    {
      name: 'DXY Divergence Play',
      icon: '💵',
      active: true,
      confidence: 60,
      desc: 'Trade gold based on DXY divergence — when gold doesn\'t react to DXY move as expected, reversal is likely.',
      setup: 'Entry: DXY makes new high but gold holds support (or vice versa)',
      condition: 'Requires active DXY monitoring + patience',
    },
  ];

  return (
    <div className="card">
      <div className="card-header">
        <h2><span className="icon">🎯</span> Strategy Insights — Gold Scalping</h2>
        <span className="header-badge">{session?.name} • ATR: ${atr.toFixed(1)}</span>
      </div>
      <div className="card-body">
        <div className="strategy-grid">
          {strategies.map((s, i) => (
            <div className={`strategy-item ${s.active ? 'active' : ''}`} key={i}>
              <div className="strategy-header">
                <span className="strategy-icon">{s.icon}</span>
                <div className="strategy-meta">
                  <span className="strategy-name">{s.name}</span>
                  <div className="strategy-confidence-row">
                    <div className="mini-bar">
                      <div className="mini-bar-fill" style={{
                        width: `${s.confidence}%`,
                        background: s.confidence >= 70 ? 'var(--green)' : s.confidence >= 50 ? 'var(--gold)' : 'var(--text-muted)',
                      }} />
                    </div>
                    <span className="strategy-conf-val" style={{
                      color: s.confidence >= 70 ? 'var(--green)' : s.confidence >= 50 ? 'var(--gold)' : 'var(--text-muted)',
                    }}>{s.confidence}%</span>
                  </div>
                </div>
                {s.active && <span className="strategy-active-dot" />}
              </div>
              <div className="strategy-desc">{s.desc}</div>
              <div className="strategy-setup">{s.setup}</div>
              <div className="strategy-condition">⚠ {s.condition}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
