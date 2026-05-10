import { useState, useEffect } from 'react';

export default function RiskRewardCalc({ analysis }) {
  const [entry, setEntry] = useState('');
  const [sl, setSl] = useState('');
  const [tp, setTp] = useState('');

  useEffect(() => {
    if (analysis) {
      setEntry(analysis.entry.toString());
      setSl(analysis.sl.toString());
      setTp(analysis.tp1.toString());
    }
  }, [analysis]);

  const risk = Math.abs(parseFloat(entry) - parseFloat(sl)) || 0;
  const reward = Math.abs(parseFloat(tp) - parseFloat(entry)) || 0;
  const rr = risk > 0 ? (reward / risk).toFixed(2) : '—';
  const rrColor = parseFloat(rr) >= 2 ? 'var(--green)' : parseFloat(rr) >= 1 ? 'var(--accent-gold)' : 'var(--red)';

  return (
    <div className="card">
      <div className="card-header">
        <h2><span className="icon">⚖️</span> Risk / Reward Calculator</h2>
      </div>
      <div className="card-body">
        <div className="rr-calc">
          <div className="rr-input-group">
            <label>Entry Price</label>
            <input value={entry} onChange={e => setEntry(e.target.value)} placeholder="0.00" />
          </div>
          <div className="rr-input-group">
            <label>Stop Loss</label>
            <input value={sl} onChange={e => setSl(e.target.value)} placeholder="0.00" />
          </div>
          <div className="rr-input-group">
            <label>Take Profit</label>
            <input value={tp} onChange={e => setTp(e.target.value)} placeholder="0.00" />
          </div>
        </div>
        <div className="rr-result">
          <span className="rr-label">Risk : Reward Ratio</span>
          <span className="rr-value" style={{ color: rrColor }}>1 : {rr}</span>
        </div>
        <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
          <div style={{ flex: 1, textAlign: 'center', padding: '6px', background: 'rgba(239, 68, 68, 0.08)', borderRadius: '6px' }}>
            <div style={{ fontSize: '9px', color: 'var(--text-muted)', marginBottom: '2px' }}>RISK</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--red)', fontWeight: 600 }}>{risk.toFixed(5)}</div>
          </div>
          <div style={{ flex: 1, textAlign: 'center', padding: '6px', background: 'rgba(16, 185, 129, 0.08)', borderRadius: '6px' }}>
            <div style={{ fontSize: '9px', color: 'var(--text-muted)', marginBottom: '2px' }}>REWARD</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--green)', fontWeight: 600 }}>{reward.toFixed(5)}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
