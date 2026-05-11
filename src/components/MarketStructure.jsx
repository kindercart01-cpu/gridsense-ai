export default function MarketStructure({ price, session }) {
  if (!price) return null;

  const atrMap = { 'Asian': 3.5, 'London': 8.5, 'New York': 12, 'NY Close': 5, 'Off-Hours': 2.5, 'Closed': 0 };
  const atr = atrMap[session?.name] || 5;

  // Derive support/resistance from round numbers near price
  const roundBase = Math.floor(price / 50) * 50;
  const support1 = roundBase;
  const support2 = roundBase - 50;
  const resistance1 = roundBase + 50;
  const resistance2 = roundBase + 100;

  // Supply/demand zones based on ATR from current price
  const demandZoneHigh = +(price - atr * 1.5).toFixed(2);
  const demandZoneLow = +(price - atr * 2.5).toFixed(2);
  const supplyZoneHigh = +(price + atr * 2.5).toFixed(2);
  const supplyZoneLow = +(price + atr * 1.5).toFixed(2);

  // Liquidity estimation from session
  const liquidityAbove = +(price + atr * 3).toFixed(2);
  const liquidityBelow = +(price - atr * 3).toFixed(2);

  return (
    <div className="card">
      <div className="card-header">
        <h2><span className="icon">🏗️</span> Market Structure — XAU/USD</h2>
        <span className="header-badge">Live @ ${price.toFixed(2)}</span>
      </div>
      <div className="card-body">
        {/* Key Structure Grid */}
        <div className="structure-grid">
          <div className="structure-item">
            <div className="structure-icon">📐</div>
            <div className="structure-title">Trend</div>
            <div className="structure-value" style={{ color: 'var(--gold)' }}>
              See TA Widget
            </div>
            <div style={{ fontSize: '10px', color: 'var(--text-muted)', marginTop: '4px' }}>EMA 20/50/200 crossover</div>
          </div>
          <div className="structure-item">
            <div className="structure-icon">💥</div>
            <div className="structure-title">BOS Level</div>
            <div className="structure-value" style={{ color: 'var(--green)' }}>${resistance1}</div>
            <div style={{ fontSize: '10px', color: 'var(--text-muted)', marginTop: '4px' }}>Break above = bullish BOS</div>
          </div>
          <div className="structure-item">
            <div className="structure-icon">🔄</div>
            <div className="structure-title">CHOCH Level</div>
            <div className="structure-value" style={{ color: 'var(--red)' }}>${support1}</div>
            <div style={{ fontSize: '10px', color: 'var(--text-muted)', marginTop: '4px' }}>Break below = trend shift</div>
          </div>
        </div>

        {/* Support & Resistance Levels */}
        <div className="levels-section">
          <div className="levels-title">Key Support & Resistance</div>
          <div className="levels-grid">
            <div className="level-item resistance">
              <span className="level-label">R2</span>
              <span className="level-price">${resistance2}</span>
              <div className="level-bar"><div className="level-bar-fill r" style={{ width: '90%' }} /></div>
            </div>
            <div className="level-item resistance">
              <span className="level-label">R1</span>
              <span className="level-price">${resistance1}</span>
              <div className="level-bar"><div className="level-bar-fill r" style={{ width: '70%' }} /></div>
            </div>
            <div className="level-item current">
              <span className="level-label">NOW</span>
              <span className="level-price" style={{ color: 'var(--gold-light)', fontWeight: 800 }}>${price.toFixed(2)}</span>
              <div className="level-bar"><div className="level-bar-fill g" style={{ width: '50%' }} /></div>
            </div>
            <div className="level-item support">
              <span className="level-label">S1</span>
              <span className="level-price">${support1}</span>
              <div className="level-bar"><div className="level-bar-fill g" style={{ width: '70%' }} /></div>
            </div>
            <div className="level-item support">
              <span className="level-label">S2</span>
              <span className="level-price">${support2}</span>
              <div className="level-bar"><div className="level-bar-fill g" style={{ width: '90%' }} /></div>
            </div>
          </div>
        </div>

        {/* Supply/Demand & Liquidity */}
        <div className="sd-grid">
          <div className="sd-zone supply">
            <div className="sd-zone-label">🔴 Supply Zone</div>
            <div className="sd-zone-range">${supplyZoneLow} — ${supplyZoneHigh}</div>
            <div className="sd-zone-desc">Institutional selling expected</div>
          </div>
          <div className="sd-zone demand">
            <div className="sd-zone-label">🟢 Demand Zone</div>
            <div className="sd-zone-range">${demandZoneLow} — ${demandZoneHigh}</div>
            <div className="sd-zone-desc">Institutional buying expected</div>
          </div>
          <div className="sd-zone liquidity">
            <div className="sd-zone-label">💧 Liquidity Above</div>
            <div className="sd-zone-range">${liquidityAbove}</div>
            <div className="sd-zone-desc">Buy-side liquidity pool</div>
          </div>
          <div className="sd-zone liquidity">
            <div className="sd-zone-label">💧 Liquidity Below</div>
            <div className="sd-zone-range">${liquidityBelow}</div>
            <div className="sd-zone-desc">Sell-side liquidity pool</div>
          </div>
        </div>
      </div>
    </div>
  );
}
