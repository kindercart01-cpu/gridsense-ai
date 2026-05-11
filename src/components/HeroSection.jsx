import { formatGoldPrice } from '../engine';
import GoldTicker from './GoldTicker';
export default function HeroSection({ price, prevPrice, session, marketOpen, spread, volatility, confidence, bias }) {
  const change = price && prevPrice ? price - prevPrice : 0;
  const changePct = prevPrice ? ((change / prevPrice) * 100).toFixed(3) : '0.000';
  const isUp = change >= 0;

  return (
    <div className="hero-grid">
      {/* Price Card */}
      <div className="hero-price-card">
        <div className="hero-pair-label">XAU / USD — Gold Spot</div>
        <div className="hero-price">${formatGoldPrice(price)}</div>
        <div className={`hero-change ${isUp ? 'up' : 'down'}`}>
          {isUp ? '▲' : '▼'} {change >= 0 ? '+' : ''}{change.toFixed(2)} ({changePct}%)
        </div>
        <GoldTicker />
        <div className={`hero-bias ${bias === 'BUY' ? 'buy' : bias === 'SELL' ? 'sell' : 'wait'}`}>
          {bias === 'BUY' ? '🟢 BULLISH BIAS' : bias === 'SELL' ? '🔴 BEARISH BIAS' : '⏸ NEUTRAL'}
        </div>
      </div>

      {/* Session */}
      <div className="hero-stat-card">
        <div className="hero-stat-label">Session</div>
        <div className="hero-stat-value" style={{ color: session?.color || '#fff' }}>
          {session?.name || '—'}
        </div>
        <div style={{ fontSize: '10px', color: 'var(--text-muted)', marginTop: '6px' }}>
          {session?.hours || ''}
        </div>
        <div style={{
          fontSize: '10px', marginTop: '8px',
          color: marketOpen ? 'var(--green)' : 'var(--red)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px',
        }}>
          <span style={{
            width: '6px', height: '6px', borderRadius: '50%',
            background: marketOpen ? 'var(--green)' : 'var(--red)',
            boxShadow: marketOpen ? '0 0 6px var(--green)' : '0 0 6px var(--red)',
          }} />
          {marketOpen ? 'Market Open' : 'Market Closed'}
        </div>
      </div>

      {/* Spread */}
      <div className="hero-stat-card">
        <div className="hero-stat-label">Spread</div>
        <div className="hero-stat-value" style={{ color: 'var(--cyan)' }}>
          {spread?.toFixed(1) || '—'} <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>pts</span>
        </div>
      </div>

      {/* Volatility */}
      <div className="hero-stat-card">
        <div className="hero-stat-label">Volatility</div>
        <div className="hero-stat-value" style={{ color: volatility > 70 ? 'var(--red)' : volatility > 40 ? 'var(--gold)' : 'var(--green)' }}>
          {volatility || 0}%
        </div>
        <div className="meter-bar-h" style={{ marginTop: '8px' }}>
          <div className="fill" style={{
            width: `${volatility || 0}%`,
            background: volatility > 70 ? 'var(--red)' : volatility > 40 ? 'var(--gold)' : 'var(--green)',
          }} />
        </div>
      </div>

      {/* Confidence */}
      <div className="hero-stat-card">
        <div className="hero-stat-label">AI Confidence</div>
        <div className="hero-stat-value" style={{ color: confidence >= 70 ? 'var(--green)' : confidence >= 40 ? 'var(--gold)' : 'var(--text-muted)' }}>
          {confidence || 0}%
        </div>
        <div className="meter-bar-h" style={{ marginTop: '8px' }}>
          <div className="fill" style={{
            width: `${confidence || 0}%`,
            background: confidence >= 70 ? 'var(--green)' : confidence >= 40 ? 'var(--gold)' : 'var(--text-muted)',
          }} />
        </div>
      </div>
    </div>
  );
}
