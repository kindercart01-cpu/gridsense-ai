import { useState, useEffect } from 'react';
import { fetchLiveIndicators } from '../engine';

export default function SignalEngine({ price, session }) {
  const [indicatorData, setIndicatorData] = useState(null);

  useEffect(() => {
    const getIndicators = async () => {
      const data = await fetchLiveIndicators('15m');
      if (data) setIndicatorData(data);
    };
    getIndicators();
    const interval = setInterval(getIndicators, 60000); // refresh every min
    return () => clearInterval(interval);
  }, []);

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

  const atrMap = { 'Asian': 3.5, 'London': 8.5, 'New York': 12, 'NY Close': 5, 'Off-Hours': 2.5 };
  const atr = atrMap[session.name] || 5;

  const entry = price;
  const signal = indicatorData?.signal || 'WAIT';
  const confidence = indicatorData?.confidence || 0;
  const reason = indicatorData?.reason || 'Analyzing market structure...';
  
  const slLong = +(price - atr * 1.5).toFixed(2);
  const tp1Long = +(price + atr * 1.2).toFixed(2);
  const tp2Long = +(price + atr * 2.4).toFixed(2);
  const slShort = +(price + atr * 1.5).toFixed(2);
  const tp1Short = +(price - atr * 1.2).toFixed(2);
  const tp2Short = +(price - atr * 2.4).toFixed(2);
  
  const isBuy = signal === 'BUY';
  const isSell = signal === 'SELL';

  return (
    <div className="card">
      <div className="card-header">
        <h2><span className="icon">🤖</span> AI Signal Engine</h2>
        <span style={{ fontSize: '10px', color: 'var(--gold)', fontFamily: 'var(--font-mono)', background: 'rgba(212,175,55,0.08)', padding: '3px 8px', borderRadius: '4px' }}>
          Live • {session.name}
        </span>
      </div>
      <div className="card-body">
        
        {/* Signal Header Section */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', paddingBottom: '16px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ 
              padding: '6px 16px', borderRadius: '4px', fontWeight: 'bold', fontSize: '18px',
              background: isBuy ? 'rgba(16,185,129,0.1)' : isSell ? 'rgba(239,68,68,0.1)' : 'rgba(255,255,255,0.05)',
              color: isBuy ? 'var(--green)' : isSell ? 'var(--red)' : 'var(--text-muted)'
            }}>
              {signal}
            </div>
            <div>
              <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Confidence</div>
              <div style={{ fontWeight: '600', color: confidence >= 70 ? 'var(--green)' : confidence >= 40 ? 'var(--gold)' : 'var(--text-muted)' }}>
                {confidence}%
              </div>
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>R:R Ratio</div>
            <div style={{ fontWeight: '600', color: 'var(--gold)' }}>1:1.6</div>
          </div>
        </div>

        <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '16px', lineHeight: '1.5' }}>
          💡 {reason}
        </p>

        {(!isBuy && !isSell) && (
           <div style={{ textAlign: 'center', padding: '24px', color: 'var(--text-muted)', fontSize: '13px' }}>
             Waiting for strong trend confirmation...
           </div>
        )}

        {isBuy && (
          <div className="signal-card buy" style={{ marginTop: '12px' }}>
            <div className="signal-detail-grid">
              <div className="signal-detail-item">
                <div className="signal-detail-label">Entry</div>
                <div className="signal-detail-value" style={{color:'#fff'}}>${entry.toFixed(2)}</div>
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
            </div>
          </div>
        )}

        {isSell && (
          <div className="signal-card sell" style={{ marginTop: '12px' }}>
            <div className="signal-detail-grid">
              <div className="signal-detail-item">
                <div className="signal-detail-label">Entry</div>
                <div className="signal-detail-value" style={{color:'#fff'}}>${entry.toFixed(2)}</div>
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
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
